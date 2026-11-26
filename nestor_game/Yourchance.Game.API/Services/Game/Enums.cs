namespace Yourchance.Game.API.Services.Game;

public enum TriggerType
{
    QuestionAnswered = 0,
    Transition = 1,
    MonthBegan = 2,
    GameEnding = 3,
    MonthEnded = 4
}

public enum TriggerResult
{
    None,
    Interrupt
}
