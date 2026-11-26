using System.ComponentModel.DataAnnotations;

namespace Nestor.ViewModels.SelfReflection;

public class SelfReflectionResultImportRequest
{
    public const int MinLevel = 1;
    public const int MaxLevel = 4;

    [MaxLength(20)]
    public required string Code { get; set; }

    [Range(MinLevel, MaxLevel)]
    public required int Level { get; set; }
}
