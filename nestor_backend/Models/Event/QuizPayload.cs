using System.Text.Json.Serialization;

namespace Nestor.Models.Event;

public abstract class QuizAttemptPayload : BasePayload
{
    public required string QuizName { get; set; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public string? AttemptId { get; set; }
}

public class QuizAnswerPayload : QuizAttemptPayload
{
    public int QuestionNumber { get; set; }
    public int AnswerNumber { get; set; }
    public bool IsCorrect { get; set; }
}

public class QuizEndPayload : QuizAttemptPayload
{
    public List<QuizEventPayloadRecord> Answers { get; set; } = [];

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public double? CorrectRatio { get; set; }
}

public class QuizRetryPayload : QuizAttemptPayload;

public record QuizEventPayloadRecord(int AnswerNumber, bool IsCorrect);
