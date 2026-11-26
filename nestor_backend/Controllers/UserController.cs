using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Nestor.Data;
using Nestor.Models.Event;
using Nestor.Models.Users;
using Nestor.Services;
using Nestor.ViewModels.Auth;
using Nestor.ViewModels.Gdpr;
using Nestor.ViewModels.Pgn;
using Nestor.ViewModels.Users;
using NodaTime;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;

namespace Nestor.Controllers;

[ApiController]
[Route("[controller]")]
public class UserController(IConfiguration configuration, IClock clock, UserManager<User> userManager, NestorDbContext dbContext, IPGNService PGNService, IAccountDeletionService accountDeletionService) : ControllerBase
{
    [HttpPost]
    [Route("login")]
    public async Task<ActionResult<TokenResponse>> LoginAsync([FromBody] UserLoginRequest request)
    {
        User? user = await userManager.FindByNameAsync(request.Username);

        if (user is null)
        {
            // Fall back to e-mail login only for an unambiguous match. Legacy
            // development accounts can still have duplicate addresses.
            string normalizedEmail = userManager.NormalizeEmail(request.Username)!;
            List<User> emailMatches = await dbContext.Users
                .Where(u => u.NormalizedEmail == normalizedEmail)
                .ToListAsync();

            if (emailMatches.Count == 1)
            {
                user = emailMatches[0];
            }
        }

        if (user != null && await userManager.CheckPasswordAsync(user, request.Password))
        {
            string accessToken = await GetAccessTokenAsync(user);

            RefreshToken refreshToken = new()
            {
                UserId = user.Id,
                Token = Convert.ToBase64String(RandomNumberGenerator.GetBytes(32)),
                Expires = DateTime.UtcNow.AddHours(configuration.GetValue<int>("JWT:RefreshTokenExpirationHours"))
            };

            await using var transaction = await dbContext.Database.BeginTransactionAsync();
            // Lock the account before canceling its pending deletion.
            Instant loginTime = clock.GetCurrentInstant();
            int updated = await dbContext.Users
                .Where(u => u.Id == user.Id && u.ConcurrencyStamp == user.ConcurrencyStamp)
                .ExecuteUpdateAsync(users => users.SetProperty(u => u.LastLogin, loginTime));
            if (updated == 0)
                return Unauthorized();

            await accountDeletionService.CancelDeletionAsync(user.Id);
            dbContext.RefreshTokens.Add(refreshToken);
            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();

            return new TokenResponse(accessToken, refreshToken.Token);
        }
        else
        {
            return BadRequest(new { message = "Username or password is incorrect" });
        }
    }

    [HttpPost]
    [Route("refresh")]
    public async Task<ActionResult<TokenResponse>> RefreshTokenAsync([FromBody] TokenRefreshRequest request)
    {
        RefreshToken? refreshToken = await dbContext.RefreshTokens.Include(r => r.User).FirstOrDefaultAsync(r => r.Token == request.Token);
        if (refreshToken is null || refreshToken.Expires < DateTime.UtcNow)
        {
            return BadRequest(new { message = "Invalid token" });
        }

        string accessToken = await GetAccessTokenAsync(refreshToken.User);

        refreshToken.Token = Convert.ToBase64String(RandomNumberGenerator.GetBytes(32));
        refreshToken.Expires = DateTime.UtcNow.AddHours(configuration.GetValue<int>("JWT:RefreshTokenExpirationHours"));

        await dbContext.SaveChangesAsync();

        return new TokenResponse(accessToken, refreshToken.Token);
    }

    [HttpDelete]
    [Route("{id:guid}/revoke")]
    public async Task<IActionResult> RevokeTokenAsync(Guid id)
    {
        Claim? user = User.Claims.FirstOrDefault(c => c.Type == ClaimTypes.NameIdentifier);
        if (user is null || Guid.Parse(user.Value) != id){
            return BadRequest();
        }

        await dbContext.RefreshTokens.Where(r => r.UserId == id).ExecuteDeleteAsync();

        return Ok();
    }

    [HttpPost]
    [Route("register")]
    public async Task<IActionResult> RegisterAsync([FromBody] UserRegistrationRequest request)
    {
        User user = new User()
        {
            UserName = request.Username,
            Email = string.IsNullOrWhiteSpace(request.Email) ? null : request.Email.Trim(),
            LastLogin = clock.GetCurrentInstant()
        };
        IdentityResult result = await userManager.CreateAsync(user, request.Password);

        if (result.Succeeded) return Ok(result);
        else return BadRequest(result);
    }

    [HttpGet]
    [Authorize]
    [Route("me")]
    public async Task<ActionResult<UserMeResponse>> GetMeAsync()
    {
        Claim? userId = User.Claims.FirstOrDefault(c => c.Type == ClaimTypes.NameIdentifier);
        if (userId is null) return Unauthorized();

        User? user = await userManager.FindByIdAsync(userId.Value);
        if (user is null) return NotFound();

        return Ok(new UserMeResponse { Id = user.Id, Username = user.UserName!, Email = user.Email });
    }

    [HttpPost]
    [Authorize]
    [Route("change-password")]
    public async Task<IActionResult> ChangePasswordAsync([FromBody] UserChangePasswordRequest request)
    {
        Claim? userId = User.Claims.FirstOrDefault(c => c.Type == ClaimTypes.NameIdentifier);
        if (userId is null) return Unauthorized();

        User? user = await userManager.FindByIdAsync(userId.Value);
        if (user is null) return NotFound();

        IdentityResult result = await userManager.ChangePasswordAsync(user, request.CurrentPassword, request.NewPassword);

        if (result.Succeeded) return Ok();
        return BadRequest(result.Errors);
    }

    [HttpPost]
    [Authorize]
    [Route("change-email")]
    public async Task<IActionResult> ChangeEmailAsync([FromBody] UserChangeEmailRequest request)
    {
        Claim? userId = User.Claims.FirstOrDefault(c => c.Type == ClaimTypes.NameIdentifier);
        if (userId is null) return Unauthorized();

        User? user = await userManager.FindByIdAsync(userId.Value);
        if (user is null) return NotFound();

        string? email = string.IsNullOrWhiteSpace(request.NewEmail) ? null : request.NewEmail.Trim();
        IdentityResult result = await userManager.SetEmailAsync(user, email);

        if (result.Succeeded) return Ok();
        return BadRequest(result.Errors);
    }

    [HttpPost]
    [Authorize]
    [Route("gdpr-request")]
    public async Task<ActionResult<GdprDataResponse>> RequestGdprDataAsync()
    {
        Claim? userId = User.Claims.FirstOrDefault(c => c.Type == ClaimTypes.NameIdentifier);
        if (userId is null) return Unauthorized();

        User? user = await userManager.FindByIdAsync(userId.Value);
        if (user is null) return NotFound();

        Guid id = user.Id;

        List<UserEvent> events = await dbContext.UserEvents
            .Where(e => e.UserId == id)
            .OrderBy(e => e.Timestamp)
            .ToListAsync();

        List<Models.EntryTest.EntryTest> entryTests = await dbContext.EntryTests
            .Where(e => e.UserId == id)
            .OrderBy(e => e.Timestamp)
            .ToListAsync();

        List<Models.Simulator.SimulatorResult> simulatorResults = await dbContext.SimulatorResults
            .Where(s => s.UserId == id)
            .OrderBy(s => s.Timestamp)
            .ToListAsync();

        PGNResponse pgn = await PGNService.GetUserPgn(id);

        List<Models.Pgn.PgnScore> pgnScores = await dbContext.PgnScores
            .Where(p => p.UserId == id)
            .OrderBy(p => p.CreatedAt)
            .ToListAsync();

        return Ok(new GdprDataResponse
        {
            User = new GdprUser
            {
                UserName = user.UserName!,
                Email = user.Email,
                LastLogin = user.LastLogin
            },
            Pgn = pgn,
            PgnScores = pgnScores.Select(p => new GdprPgnScore
            {
                CreatedAt = p.CreatedAt,
                Source = p.Source,
                Category = p.Category,
                Value = p.Value
            }),
            Events = events.Select(e => new GdprEvent
            {
                Timestamp = e.Timestamp,
                Payload = e.Payload
            }),
            EntryTests = entryTests.Select(e => new GdprEntryTest
            {
                Timestamp = e.Timestamp,
                Results = e.Results
            }),
            SimulatorResults = simulatorResults.Select(s => new GdprSimulatorResult
            {
                Timestamp = s.Timestamp,
                Type = s.Type,
                Generator = s.Generator,
                Answer = s.Answer,
                Correct = s.Correct
            })
        });
    }

    [HttpPost]
    [Authorize]
    [Route("delete-request")]
    public async Task<IActionResult> RequestAccountDeletionAsync()
    {
        Claim? userId = User.Claims.FirstOrDefault(c => c.Type == ClaimTypes.NameIdentifier);
        if (userId is null) return Unauthorized();

        User? user = await userManager.FindByIdAsync(userId.Value);
        if (user is null) return NotFound();

        return await accountDeletionService.ScheduleDeletionAsync(user.Id) ? Ok() : NotFound();
    }

    private async Task<string> GetAccessTokenAsync(User user)
    {
        var userRoles = await userManager.GetRolesAsync(user) ?? [];

        SymmetricSecurityKey signInKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(configuration["JWT:Secret"]!));
        SecurityTokenDescriptor tokenDescriptor = new SecurityTokenDescriptor
        {
            Subject = new ClaimsIdentity(
            [
                    new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
                    new Claim("security_stamp", await userManager.GetSecurityStampAsync(user)),
                    new Claim(ClaimTypes.Role, userRoles.FirstOrDefault(string.Empty))
            ]),
            Expires = DateTime.UtcNow.AddMinutes(configuration.GetValue<int>("JWT:AccessTokenExpirationMinutes")),
            SigningCredentials = new SigningCredentials(signInKey, SecurityAlgorithms.HmacSha256Signature)
        };
        JwtSecurityTokenHandler tokenHandler = new JwtSecurityTokenHandler();
        SecurityToken securityToken = tokenHandler.CreateToken(tokenDescriptor);

        return tokenHandler.WriteToken(securityToken);
    }
}
