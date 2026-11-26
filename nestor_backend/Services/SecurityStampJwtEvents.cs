using System.Security.Claims;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Nestor.Models.Users;

namespace Nestor.Services;

public class SecurityStampJwtEvents(UserManager<User> userManager) : JwtBearerEvents
{
    public override async Task TokenValidated(TokenValidatedContext context)
    {
        string? id = context.Principal?.FindFirstValue(ClaimTypes.NameIdentifier);
        string? stamp = context.Principal?.FindFirstValue("security_stamp");
        User? user = id is null ? null : await userManager.FindByIdAsync(id);
        if (user is null || stamp is null || stamp != await userManager.GetSecurityStampAsync(user))
        {
            context.Fail("Session is no longer valid.");
        }
    }
}
