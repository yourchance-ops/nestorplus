using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace Nestor.ViewModels.Simulator;

public class SimulatorResultImportRequest
{
    [JsonPropertyName("code")]
    [MaxLength(20)]
    public required string Code { get; set; }

    [JsonPropertyName("answer")]
    public required int Answer { get; set; }

    [JsonPropertyName("correct")]
    public required bool Correct { get; set; }
}
