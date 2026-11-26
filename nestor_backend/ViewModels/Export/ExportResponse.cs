using System.Text.Json;
using NodaTime;

namespace Nestor.ViewModels.Export;

public class ExportResponse
{
    public Guid UserId { get; set; }
    public IEnumerable<EventExport> Events { get; set; } = [];
}

public class EventExport
{
    public Instant Timestamp { get; set; }
    public JsonDocument Payload { get; set; }
}
