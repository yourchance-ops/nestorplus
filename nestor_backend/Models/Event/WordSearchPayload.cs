namespace Nestor.Models.Event;

public class WordSearchFoundPayload : BasePayload
{
    public required string QuizName { get; set; }
    public required string Word { get; set; }
    public required int FoundCount { get; set; }
    public required int TotalCount { get; set; }
}

public class WordSearchCompletePayload : BasePayload
{
    public required string QuizName { get; set; }
    public required int TotalWords { get; set; }
}

public class WordSearchResetPayload : BasePayload
{
    public required string QuizName { get; set; }
}
