using Microsoft.AspNetCore.DataProtection.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using Nestor.Models.EntryTest;
using Nestor.Models.Event;
using Nestor.Models.Pgn;
using Nestor.Models.Simulator;
using Nestor.Models.Users;

namespace Nestor.Data;

public class NestorDbContext(DbContextOptions<NestorDbContext> options) : IdentityDbContext<User, IdentityRole<Guid>, Guid>(options), IDataProtectionKeyContext
{
    public DbSet<DataProtectionKey> DataProtectionKeys { get; set; }

    public DbSet<UserEvent> UserEvents { get; set; }
    public DbSet<UserDeletion> UserDeletions { get; set; }
    public DbSet<RefreshToken> RefreshTokens { get; set; }
    public DbSet<SimulatorResult> SimulatorResults { get; set; }
    public DbSet<PgnScore> PgnScores { get; set; }
    public DbSet<EntryTest> EntryTests { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.ApplyConfigurationsFromAssembly(typeof(NestorDbContext).Assembly);
    }
}
