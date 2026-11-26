namespace Nestor.Models.Event;

public class QuizPointAnswerPayload : QuizAttemptPayload
{
    public int QuestionNumber { get; set; }
    public int AnswerNumber { get; set; }
    public int Points { get; set; }
}

public class QuizPointEndPayload : QuizAttemptPayload
{
    public List<QuizPointEventPayloadRecord> Answers { get; set; } = [];
    public double PointsRatio { get; set; }
}

public record QuizPointEventPayloadRecord(int AnswerNumber, int Points);
