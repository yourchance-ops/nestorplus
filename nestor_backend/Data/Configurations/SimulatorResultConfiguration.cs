using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Nestor.Models.Simulator;

namespace Nestor.Data.Configurations;

public class SimulatorResultConfiguration : IEntityTypeConfiguration<SimulatorResult>
{
    public void Configure(EntityTypeBuilder<SimulatorResult> builder)
    {
        builder.HasKey(r => r.Id);
        builder.HasOne(r => r.User).WithMany().HasForeignKey(r => r.UserId);
        builder.HasIndex(r => r.UserId);
        builder.Property(r => r.Type).HasMaxLength(8);
        builder.Property(r => r.Generator).HasMaxLength(20);
    }
}
