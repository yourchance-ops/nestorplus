using Microsoft.EntityFrameworkCore;
using Yourchance.Game.API.Models;

namespace Yourchance.Game.API.Data;

public class GameDbContext(DbContextOptions<GameDbContext> options) : DbContext(options)
{
    public DbSet<GameDefinition> GameDefinitions => Set<GameDefinition>();
    public DbSet<GameNode> GameNodes => Set<GameNode>();
    public DbSet<GameInstance> GameInstances => Set<GameInstance>();
    public DbSet<GameTransition> GameTransitions => Set<GameTransition>();
    public DbSet<GameEvent> GameEvents => Set<GameEvent>();
    public DbSet<GameTriggeredEvent> GameTriggeredEvents => Set<GameTriggeredEvent>();
    public DbSet<GameAnswer> GameAnswers => Set<GameAnswer>();
    public DbSet<KnowledgeQuestion> KnowledgeQuestions => Set<KnowledgeQuestion>();
    public DbSet<KnowledgeQuestionOption> KnowledgeQuestionOptions => Set<KnowledgeQuestionOption>();
    public DbSet<Tag> Tags => Set<Tag>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // JSONB columns
        modelBuilder.Entity<GameDefinition>().Property(e => e.Properties).HasColumnType("jsonb");
        modelBuilder.Entity<GameNode>().Property(e => e.Properties).HasColumnType("jsonb");
        modelBuilder.Entity<GameInstance>().Property(e => e.Properties).HasColumnType("jsonb");
        modelBuilder.Entity<GameEvent>().Property(e => e.Properties).HasColumnType("jsonb");
        modelBuilder.Entity<GameTriggeredEvent>().Property(e => e.Properties).HasColumnType("jsonb");
        modelBuilder.Entity<GameAnswer>().Property(e => e.Properties).HasColumnType("jsonb");
        modelBuilder.Entity<KnowledgeQuestion>().Property(e => e.Properties).HasColumnType("jsonb");
        modelBuilder.Entity<KnowledgeQuestionOption>().Property(e => e.Properties).HasColumnType("jsonb");

        // GameTransition — dual FK to GameNode
        modelBuilder.Entity<GameTransition>()
            .HasOne(t => t.From)
            .WithMany(n => n.TransitionsFrom)
            .HasForeignKey(t => t.FromId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<GameTransition>()
            .HasOne(t => t.To)
            .WithMany(n => n.TransitionsTo)
            .HasForeignKey(t => t.ToId)
            .OnDelete(DeleteBehavior.Restrict);

        // GameInstance.CurrentNode — optional FK, no cascade
        modelBuilder.Entity<GameInstance>()
            .HasOne(i => i.CurrentNode)
            .WithMany()
            .HasForeignKey(i => i.CurrentNodeId)
            .OnDelete(DeleteBehavior.Restrict);

        // Tag — polymorphic (no navigation), indexes
        modelBuilder.Entity<Tag>().HasIndex(t => t.Name);
        modelBuilder.Entity<Tag>().HasIndex(t => t.SourceType);
    }
}
