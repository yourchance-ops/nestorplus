namespace Nestor.Models.Event;

public class VideoPlayPayload : BasePayload
{
    public required string VideoName { get; set; }
    public required double VideoTimestamp { get; set; }
}

public class VideoEndPayload : BasePayload
{
    public required string VideoName { get; set; }
}

public class VideoPausePayload : BasePayload
{
    public required string VideoName { get; set; }
    public required double VideoTimestamp { get; set; }
}

public class VideoSeekPayload : BasePayload
{
    public required string VideoName { get; set; }
    public required double VideoTimestamp { get; set; }
}
