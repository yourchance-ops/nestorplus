using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Nestor.Models.Elearning;


namespace Nestor.Data.Configurations;

public class LearningModuleProgressConfiguration : IEntityTypeConfiguration<LearningModuleProgress>
{
    public void Configure(EntityTypeBuilder<LearningModuleProgress> builder)
    {
        builder.HasKey(p => new { p.UserId, p.LearningModuleId });
    }
}
