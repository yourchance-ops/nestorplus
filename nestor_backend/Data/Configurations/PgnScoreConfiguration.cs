using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Nestor.Models.Pgn;

namespace Nestor.Data.Configurations;

public class PgnScoreConfiguration : IEntityTypeConfiguration<PgnScore>
{
    public void Configure(EntityTypeBuilder<PgnScore> builder)
    {
        builder.HasKey(s => s.Id);
        builder.HasOne(s => s.User).WithMany().HasForeignKey(s => s.UserId);
        builder.HasIndex(s => new { s.UserId, s.Source, s.Category, s.CreatedAt });
    }
}
