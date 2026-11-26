using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Nestor.Models.Users;

namespace Nestor.Services;

public class OptionalEmailUserValidator(IdentityErrorDescriber errors) : UserValidator<User>(errors)
{
    public override async Task<IdentityResult> ValidateAsync(UserManager<User> manager, User user)
    {
        string? email = await manager.GetEmailAsync(user);
        if (manager.Options.User.RequireUniqueEmail && !string.IsNullOrWhiteSpace(email))
        {
            string? normalizedEmail = manager.NormalizeEmail(email);
            // AnyAsync also handles legacy duplicate development accounts; Identity's
            // default SingleOrDefaultAsync email lookup would throw for those addresses.
            if (await manager.Users.AnyAsync(u => u.NormalizedEmail == normalizedEmail && u.Id != user.Id))
            {
                return IdentityResult.Failed(Describer.DuplicateEmail(email));
            }
        }

        IdentityResult result = await base.ValidateAsync(manager, user);
        if (result.Succeeded || !string.IsNullOrWhiteSpace(email)) return result;

        // Keep Identity's username validation, while allowing accounts without an email.
        string invalidEmailCode = Describer.InvalidEmail(email).Code;
        IdentityError[] remainingErrors = result.Errors.Where(e => e.Code != invalidEmailCode).ToArray();
        return remainingErrors.Length == 0 ? IdentityResult.Success : IdentityResult.Failed(remainingErrors);
    }
}
