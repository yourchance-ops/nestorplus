using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Nestor.Models.Users;

namespace Nestor.Data.Configurations;

public class IdentityRoleConfiguration : IEntityTypeConfiguration<IdentityRole<Guid>>
{
    public void Configure(EntityTypeBuilder<IdentityRole<Guid>> builder)
    {
        // Make sure to change ConcurrencyStamps if editing any of the seeded roles
        builder.HasData(
            new IdentityRole<Guid>
            {
                Id = Guid.Parse("2961baa2-2c9f-43c4-94da-5832cfe248b6"),
                Name = Roles.Admin,
                NormalizedName = Roles.Admin.ToUpper(),
                ConcurrencyStamp = "98386b21-fd42-469b-badd-d19ba0c1b06d"
            },
            new IdentityRole<Guid>
            {
                Id = Guid.Parse("20c37e2e-b7f4-4277-9a0c-f513b5be35e1"),
                Name = Roles.Export,
                NormalizedName = Roles.Export.ToUpper(),
                ConcurrencyStamp = "c99da3d1-4cb8-4595-91f3-78c000bfb498"
            },
            new IdentityRole<Guid>
            {
                Id = Guid.Parse("f61a5c69-ee48-4ad1-a373-ab98b2f697c5"),
                Name = Roles.ResearchData,
                NormalizedName = Roles.ResearchData.ToUpperInvariant(),
                ConcurrencyStamp = "698d07c4-fb46-4165-854d-50689c796b01"
            }
        );
    }
}
