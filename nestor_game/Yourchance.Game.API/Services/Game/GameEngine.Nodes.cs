using Microsoft.EntityFrameworkCore;
using System.Text.Json.Nodes;
using Yourchance.Game.API.Models;

namespace Yourchance.Game.API.Services.Game;

public partial class GameEngine
{
    private static class NodeTypes
    {
        public const string Screen = "Game::Nodes::Screen";
        public const string PickGoal = "Game::Nodes::PickGoal";
        public const string Task = "Game::Nodes::Task";
        public const string TaskPick = "Game::Nodes::TaskPick";
        public const string ScreenMonthBegin = "Game::Nodes::ScreenMonthBegin";
        public const string ScreenMonthSummary = "Game::Nodes::ScreenMonthSummary";
        public const string EndGame = "Game::Nodes::EndGame";
    }

    private async Task HandleNodeInput(GameInstanceContext ctx, JsonObject input, CancellationToken ct)
    {
        var node = ctx.Instance.CurrentNode!;
        switch (node.Type)
        {
            case NodeTypes.Screen:
                await HandleScreenInput(ctx, node, input, ct);
                break;
            case NodeTypes.PickGoal:
                await HandlePickGoalInput(ctx, node, input, ct);
                break;
            case NodeTypes.Task:
                await HandleTaskInput(ctx, node, input, ct);
                break;
            case NodeTypes.TaskPick:
                await HandleTaskPickInput(ctx, node, input, ct);
                break;
            case NodeTypes.ScreenMonthBegin:
                await HandleScreenMonthBeginInput(ctx, node, input, ct);
                break;
            case NodeTypes.ScreenMonthSummary:
                await HandleScreenMonthSummaryInput(ctx, node, input, ct);
                break;
            case NodeTypes.EndGame:
                HandleEndGameInput(ctx, input);
                break;
        }
    }

    private async Task NodeEnter(GameInstanceContext ctx, GameNode node, GameTransition? transition, CancellationToken ct)
    {
        switch (node.Type)
        {
            case NodeTypes.Task:
            case NodeTypes.TaskPick:
                await TaskNodeEnter(ctx, node, ct);
                break;
            case NodeTypes.ScreenMonthBegin:
                ScreenMonthBeginEnter(ctx, node);
                break;
            case NodeTypes.ScreenMonthSummary:
                await ScreenMonthSummaryEnter(ctx, node, ct);
                break;
            case NodeTypes.EndGame:
                await EndGameEnter(ctx, node, ct);
                break;
        }
    }

    private async Task NodeExit(GameInstanceContext ctx, GameNode node, GameTransition transition, CancellationToken ct)
    {
        switch (node.Type)
        {
            case NodeTypes.Task:
            case NodeTypes.TaskPick:
                TaskNodeExit(ctx, node);
                break;
            case NodeTypes.ScreenMonthBegin:
                ScreenMonthBeginExit(ctx);
                break;
            case NodeTypes.ScreenMonthSummary:
                ctx.DeleteProperty("month_summary");
                break;
        }
    }

    // ── Screen ───────────────────────────────────────────────────────────

    private async Task HandleScreenInput(GameInstanceContext ctx, GameNode node, JsonObject input, CancellationToken ct)
    {
        if (input["type"]?.GetValue<string>() != "next") return;
        await DoTransition(ctx, node, await FirstOutTransition(node.Id, ct), ct);
    }

    // ── PickGoal ─────────────────────────────────────────────────────────

    private async Task HandlePickGoalInput(GameInstanceContext ctx, GameNode node, JsonObject input, CancellationToken ct)
    {
        if (input["goal"] is not JsonNode goalNode) return;
        int goal = goalNode.GetValue<int>();
        if (goal is < 1 or > 3) return;

        ctx.SetProperty("goal", goal);
        ctx.SetProperty("state", "playing");
        await DoTransition(ctx, node, await FirstOutTransition(node.Id, ct), ct);
    }

    // ── Task ─────────────────────────────────────────────────────────────

    private async Task HandleTaskInput(GameInstanceContext ctx, GameNode node, JsonObject input, CancellationToken ct)
    {
        switch (input["type"]?.GetValue<string>())
        {
            case "answer":
                CheckQuestionState(ctx, "init");
                await HandleTaskAnswer(ctx, node, input, ct);
                break;

            case "next":
                CheckQuestionState(ctx, "finished");
                await HandleTaskNext(ctx, node, ct);
                break;

            default:
                throw new InvalidOperationException("Invalid action");
        }
    }

    private async Task HandleTaskPickInput(GameInstanceContext ctx, GameNode node, JsonObject input, CancellationToken ct)
    {
        switch (input["type"]?.GetValue<string>())
        {
            case "answer":
                CheckQuestionState(ctx, "init");
                await HandleTaskAnswer(ctx, node, input, ct);
                await HandleTaskNext(ctx, node, ct);
                break;

            default:
                throw new InvalidOperationException("Invalid action");
        }
    }

    private async Task TaskNodeEnter(GameInstanceContext ctx, GameNode node, CancellationToken ct)
    {
        KnowledgeQuestion question = node.Type == NodeTypes.TaskPick
            ? await SelectTaskPickQuestion(node, ct)
            : await SelectQuestion(ctx, node, ct);

        ctx.SetProperty("question", BuildQuestionProperty(question));
        ctx.SetProperty("question_state", "init");

        if (node.Type == NodeTypes.TaskPick)
        {
            var kind = GameInstanceContext.NodeProperty(node, "question_kind");
            ctx.SetProperty("question_kind", kind);
        }

        ctx.Sync();
    }

    private void TaskNodeExit(GameInstanceContext ctx, GameNode node)
    {
        ctx.DeleteProperty("question");
        ctx.DeleteProperty("question_state");
        ctx.DeleteProperty("question_answer");
        ctx.DeleteProperty("question_result");
        if (node.Type == NodeTypes.TaskPick)
            ctx.DeleteProperty("question_kind");
    }

    private async Task HandleTaskAnswer(GameInstanceContext ctx, GameNode node, JsonObject input, CancellationToken ct)
    {
        var questionId = ctx.GetProperty("question")?["_id"]!.GetValue<long>();
        var answer = input["id"];   // a number for simple questions, an array of slot positions for DnD

        var result = await EvaluateQuestion(ctx, node, questionId!.Value, answer, ct);

        ctx.SetProperty("question_state", "finished");
        // DnD answers are arrays and have no consequent question; only a simple answer
        // (an option id) needs to be remembered for consequent-question lookup.
        ctx.SetProperty("question_answer", answer is JsonArray ? null : answer);
        ctx.SetProperty("question_result", result);
    }

    private async Task HandleTaskNext(GameInstanceContext ctx, GameNode node, CancellationToken ct)
    {
        var results = await TriggerEvents(ctx, TriggerType.QuestionAnswered, null, ct);

        if (results.Any(r => r == TriggerResult.Interrupt))
            PauseNode(ctx, new JsonObject { ["state"] = "question_answered" });
        else
            await QuestionAnswered(ctx, node, ct);
    }

    private async Task QuestionAnswered(GameInstanceContext ctx, GameNode node, CancellationToken ct)
    {
        var questionId = ctx.GetProperty("question")?["_id"]!.GetValue<long>();
        var lastAnswerId = ctx.GetProperty("question_answer")?.GetValue<long>();

        var consequent = await GetConsequentialQuestion(questionId!.Value, lastAnswerId, ct);

        if (consequent is not null)
        {
            ctx.SetProperty("question", BuildQuestionProperty(consequent));
            ctx.SetProperty("question_state", "init");
            ctx.DeleteProperty("question_answer");
        }
        else
        {
            await DoTransition(ctx, node, await FirstOutTransition(node.Id, ct), ct);
        }
    }

    private static void CheckQuestionState(GameInstanceContext ctx, string expected)
    {
        var actual = ctx.GetProperty("question_state")?.GetValue<string>();
        if (actual != expected)
            throw new InvalidOperationException($"Invalid question state. Expected: {expected}, Actual: {actual}");
    }

    // ── ScreenMonthBegin ─────────────────────────────────────────────────

    private async Task HandleScreenMonthBeginInput(GameInstanceContext ctx, GameNode node, JsonObject input, CancellationToken ct)
    {
        if (input["type"]?.GetValue<string>() != "next") return;

        var results = await TriggerEvents(ctx, TriggerType.MonthBegan, null, ct);

        if (results.Any(r => r == TriggerResult.Interrupt))
            PauseNode(ctx, new JsonObject { ["state"] = "month_began" });
        else
            await DoTransition(ctx, node, await FirstOutTransition(node.Id, ct), ct);
    }

    private void ScreenMonthBeginEnter(GameInstanceContext ctx, GameNode node)
    {
        var month = ctx.GetProperty("month_no")?.GetValue<int>() ?? 0;
        ctx.SetProperty("month_no", month + 1);

        var moneyArr = ctx.GetStatArray("money");
        int incomes = 0, expenses = 0;

        foreach (var item in moneyArr)
        {
            if (item is not JsonObject m) continue;
            int inc = m["income"]?.GetValue<int>() ?? 0;
            int exp = m["expense"]?.GetValue<int>() ?? 0;
            incomes += inc;
            expenses += exp;
        }

        ctx.SetProperty("summary", new JsonArray
        {
            new JsonObject { ["name"] = "work", ["income"] = incomes },
            new JsonObject { ["name"] = "fix_expenses", ["expense"] = expenses }
        });
        ctx.SetProperty("income", incomes);
        ctx.SetProperty("expense", expenses);

        int savings = ctx.GetStatInt("savings");
        ctx.SetStatInt("savings", savings + incomes - expenses);
    }

    private static void ScreenMonthBeginExit(GameInstanceContext ctx)
    {
        ctx.DeleteProperty("summary");
        ctx.DeleteProperty("income");
        ctx.DeleteProperty("expense");
    }

    // ── ScreenMonthSummary ───────────────────────────────────────────────

    private async Task HandleScreenMonthSummaryInput(GameInstanceContext ctx, GameNode node, JsonObject input, CancellationToken ct)
    {
        if (input["type"]?.GetValue<string>() != "next") return;

        var results = await TriggerEvents(ctx, TriggerType.MonthEnded, null, ct);

        if (results.Any(r => r == TriggerResult.Interrupt))
            PauseNode(ctx, new JsonObject { ["state"] = "month_ended" });
        else
            await DoTransition(ctx, node, await FirstOutTransition(node.Id, ct), ct);
    }

    private async Task ScreenMonthSummaryEnter(GameInstanceContext ctx, GameNode node, CancellationToken ct)
    {
        var month = ctx.GetProperty("month_no")?.GetValue<int>() ?? 0;

        var answers = await _db.GameAnswers
            .Where(a => a.GameInstanceId == ctx.Instance.Id
                && a.GameNode.Type == NodeTypes.Task
                && EF.Functions.JsonContains(a.GameNode.Properties!, $"{{\"month_no\": {month}}}"))
            .OrderBy(a => a.CreatedAt)
            .Select(a => new { a.Id, a.Properties })
            .ToListAsync(ct);

        var summary = new JsonArray();
        foreach (var a in answers)
        {
            var statsNode = a.Properties is not null
                ? JsonNode.Parse(a.Properties)?["stats"]
                : null;
            summary.Add(new JsonObject { ["id"] = a.Id, ["stats"] = statsNode?.DeepClone() });
        }

        ctx.SetProperty("month_summary", summary);
    }

    // ── EndGame ───────────────────────────────────────────────────────────

    private static void HandleEndGameInput(GameInstanceContext ctx, JsonObject input)
    {
        switch (input["type"]?.GetValue<string>())
        {
            case "next":
                ctx.SetProperty("screen", "dashboard");
                break;

            default:
                throw new InvalidOperationException("Invalid action");
        }
    }

    private async Task EndGameEnter(GameInstanceContext ctx, GameNode node, CancellationToken ct)
    {
        var results = await TriggerEvents(ctx, TriggerType.GameEnding, null, ct);

        if (results.Any(r => r == TriggerResult.Interrupt))
            PauseNode(ctx, new JsonObject { ["state"] = "game_ending" });
        else
            ResolveWinState(ctx);
    }

    private static void ResolveWinState(GameInstanceContext ctx)
    {
        ctx.SetProperty("screen", "dashboard");
        ctx.SetProperty("state", "win");

        int savings = ctx.GetStatInt("savings");
        int happiness = ctx.GetStatInt("happiness");
        int energy = ctx.GetStatInt("energy");
        int goal = ctx.GetProperty("goal")?.GetValue<int>() ?? 0;

        switch (goal)
        {
            case 1:
                ctx.SetProperty("win_image", savings > 0 ? "simple" : null);
                if (savings <= 0) ctx.SetProperty("state", "failed");
                break;
            case 2:
                ctx.SetProperty("win_image", savings > 100000 ? "vacation" : null);
                if (savings <= 100000) ctx.SetProperty("state", "failed");
                break;
            case 3:
                ctx.SetProperty("win_image", energy > 60 && happiness > 90 ? "happiness" : null);
                if (!(energy > 60 && happiness > 90)) ctx.SetProperty("state", "failed");
                break;
        }
    }

    // ── ResumeNode (after active events are dismissed) ───────────────────

    public async Task ResumeNode(GameInstanceContext ctx, CancellationToken ct)
    {
        var node = ctx.Instance.CurrentNode!;
        var pause = ctx.GetProperty("_pause")?.AsObject();
        if (pause is null) return;

        var state = pause["state"]?.GetValue<string>();

        switch (node.Type)
        {
            case NodeTypes.Task:
            case NodeTypes.TaskPick:
                if (state == "question_answered")
                {
                    ctx.DeleteProperty("_pause");
                    await QuestionAnswered(ctx, node, ct);
                    return;
                }
                break;

            case NodeTypes.ScreenMonthBegin:
                if (state == "month_began")
                {
                    ctx.DeleteProperty("_pause");
                    await DoTransition(ctx, node, await FirstOutTransition(node.Id, ct), ct);
                    return;
                }
                break;

            case NodeTypes.ScreenMonthSummary:
                if (state == "month_ended")
                {
                    ctx.DeleteProperty("_pause");
                    await DoTransition(ctx, node, await FirstOutTransition(node.Id, ct), ct);
                    return;
                }
                break;

            case NodeTypes.EndGame:
                if (state == "game_ending")
                {
                    ctx.DeleteProperty("_pause");
                    ResolveWinState(ctx);
                    return;
                }
                break;
        }

        // fallback: base transition resume
        await ResumeFromPause(ctx, ct);
    }
}
