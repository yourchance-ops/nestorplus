namespace Nestor.Models.Event;

public abstract class ActivityPayload : BasePayload
{
    public required string ActivityId { get; set; }
    public required string AttemptId { get; set; }
}

public class PexesoQuestionAnsweredPayload : ActivityPayload
{
    public required string QuestionId { get; set; }
    public required int OptionId { get; set; }
    public required bool IsCorrect { get; set; }
    public required int TurnNumber { get; set; }
}

public class PexesoCompletePayload : ActivityPayload
{
    public required int TurnCount { get; set; }
    public required int TotalPairs { get; set; }
}

public class PexesoResetPayload : ActivityPayload;

public class CrosswordClueCheckedPayload : ActivityPayload
{
    public required int ClueId { get; set; }
    public required int EvaluationNumber { get; set; }
    public required bool IsCorrect { get; set; }
}

public class CrosswordCompletePayload : ActivityPayload;
public class CrosswordResetPayload : ActivityPayload;

public abstract class ActivityPlacementPayload : ActivityPayload
{
    public required bool IsCorrect { get; set; }
    public required int PlacementNumber { get; set; }
}

public class TermMatchPlacedPayload : ActivityPlacementPayload
{
    public required int ItemId { get; set; }
    public required int SlotId { get; set; }
}

public class TermMatchCompletePayload : ActivityPayload;
public class TermMatchResetPayload : ActivityPayload;

public class FillInBlankPlacedPayload : ActivityPlacementPayload
{
    public required int WordId { get; set; }
    public required int BlankId { get; set; }
}

public class FillInBlankCompletePayload : ActivityPayload;
public class ImageOrderCompletePayload : ActivityPayload;
public class ImageOrderResetPayload : ActivityPayload;

public class CategorySortPlacedPayload : ActivityPlacementPayload
{
    public required int CardId { get; set; }
    public required int CategoryId { get; set; }
}

public class CategorySortCompletePayload : ActivityPayload;
public class CategorySortResetPayload : ActivityPayload;

public class DecisionAnsweredPayload : ActivityPayload
{
    public required string OptionId { get; set; }
    public required bool IsCorrect { get; set; }
    public required int SelectionNumber { get; set; }
}
