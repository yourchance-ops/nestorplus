using Microsoft.AspNetCore.Identity;
using NodaTime;

namespace Nestor.Models.Users;

public class User : IdentityUser<Guid>
{
    public Instant LastLogin { get; set; }
}
