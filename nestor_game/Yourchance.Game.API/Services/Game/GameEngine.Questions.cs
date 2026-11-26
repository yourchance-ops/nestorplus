using Microsoft.EntityFrameworkCore;
using System.Text.Json.Nodes;
using Yourchance.Game.API.Models;

namespace Yourchance.Game.API.Services.Game;

public partial class GameEngine
{
    private async Task<JsonObject> EvaluateQuestion(
        GameInstanceContext ctx, GameNode node, long questionId, JsonNode? answer, CancellationToken ct)
    {
        var question = await _db.KnowledgeQuestions
            .Include(q => q.Options)
            .FirstAsync(q => q.Id == questionId, ct);

        bool isDnd = question.Type == "Knowledge::Questions::DndQuestion";

        JsonObject result = isDnd
            ? EvaluateDndQuestion(ctx, question, answer as JsonArray)
            : EvaluateSimpleQuestion(ctx, question, answer!.GetValue<long>());

        _db.GameAnswers.Add(new GameAnswer
        {
            GameInstanceId = ctx.Instance.Id,
            GameNodeId = node.Id,
            KnowledgeQuestionId = questionId,
            KnowledgeQuestionOptionId = isDnd ? null : answer!.GetValue<long>(),
            Properties = result.ToJsonString(),
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        });

        return result;
    }

    private JsonObject EvaluateSimpleQuestion(GameInstanceContext ctx, KnowledgeQuestion question, long answerId)
    {
        var option = question.Options.First(o => o.Id == answerId);
        var optProps = option.Properties is not null ? JsonNode.Parse(option.Properties)?.AsObject() : null;

        var statsChange = optProps?["stats"]?.AsObject();
        ApplyStatsChanges(ctx, statsChange);

        return new JsonObject
        {
            ["outcome"] = optProps?["outcome"]?.DeepClone(),
            ["stats"] = statsChange?.DeepClone()
        };
    }

    private JsonObject EvaluateDndQuestion(GameInstanceContext ctx, KnowledgeQuestion question, JsonArray? answer)
    {
        var qProps = question.Properties is not null ? JsonNode.Parse(question.Properties)?.AsObject() : null;

        // The submitted answer and correct_order are both arrays of slot positions
        // (e.g. [3,2,1]); the answer is correct when they match element-wise.
        var correctOrder = qProps?["correct_order"]?.AsArray();
        bool correct = correctOrder is not null && answer is not null && DndOrderMatches(correctOrder, answer);

        var statsKey = correct ? "correct_stats" : "incorrect_stats";
        var outcomeKey = correct ? "correct_outcome" : "incorrect_outcome";

        var statsChange = qProps?[statsKey]?.AsObject();
        ApplyStatsChanges(ctx, statsChange);

        return new JsonObject
        {
            ["outcome"] = qProps?[outcomeKey]?.DeepClone(),
            ["stats"] = statsChange?.DeepClone()
        };
    }

    private static bool DndOrderMatches(JsonArray correct, JsonArray answer)
    {
        if (correct.Count != answer.Count) return false;
        for (int i = 0; i < correct.Count; i++)
        {
            if (correct[i]?.GetValue<int>() != answer[i]?.GetValue<int>())
                return false;
        }
        return true;
    }

    private void ApplyStatsChanges(GameInstanceContext ctx, JsonObject? changes)
    {
        if (changes is null) return;

        foreach (var kvp in changes)
        {
            var key = kvp.Key;
            if (key.Length < 2) continue;

            var op = key[^1];
            var statName = key[..^1];
            var val = kvp.Value;

            switch (op)
            {
                case '+':
                    ctx.SetStatInt(statName, ctx.GetStatInt(statName) + (val?.GetValue<int>() ?? 0));
                    break;
                case '-':
                    ctx.SetStatInt(statName, ctx.GetStatInt(statName) - (val?.GetValue<int>() ?? 0));
                    break;
                case '=':
                    ctx.SetStatInt(statName, val?.GetValue<int>() ?? 0);
                    break;
                case 'a':
                    if (val is JsonObject item)
                        ctx.AppendToStatArray(statName, item);
                    break;
            }
        }
    }

    private async Task<KnowledgeQuestion> SelectQuestion(GameInstanceContext ctx, GameNode node, CancellationToken ct)
    {
        var answeredIds = await _db.GameAnswers
            .Where(a => a.GameInstanceId == ctx.Instance.Id)
            .Select(a => a.KnowledgeQuestionId)
            .ToListAsync(ct);

        var filterNode = GameInstanceContext.NodeProperty(node, "filter")?.AsObject();

        var query = _db.KnowledgeQuestions
            .Include(q => q.Options)
            .Where(q => !answeredIds.Contains(q.Id));

        if (filterNode?["dnd"] is JsonNode dndFilter)
        {
            bool isDnd = dndFilter.GetValue<bool>();
            if (isDnd)
                query = query.Where(q => q.Type == "Knowledge::Questions::DndQuestion");
            else
                query = query.Where(q => q.Type != "Knowledge::Questions::DndQuestion");
        }

        var candidates = await query.ToListAsync(ct);

        // filter by tags (consequent exclusion + tag match)
        var tagFilter = filterNode?["tags"]?.AsArray()
            ?.Select(t => t?.GetValue<string>())
            .Where(t => t is not null)
            .ToList();

        var taggedQuestions = await _db.Tags
            .Where(t => t.SourceType == "Knowledge::Question" && candidates.Select(c => c.Id).Contains(t.SourceId ?? 0))
            .Select(t => new { t.SourceId, t.Name })
            .ToListAsync(ct);

        var tagsByQuestion = taggedQuestions
            .Where(t => t.SourceId.HasValue)
            .GroupBy(t => t.SourceId!.Value)
            .ToDictionary(g => g.Key, g => g.Select(t => t.Name).ToList());

        var selectable = candidates.Where(q =>
        {
            var tags = tagsByQuestion.GetValueOrDefault(q.Id) ?? [];
            if (tags.Contains("consequent")) return false;
            if (tagFilter is { Count: > 0 })
                return tagFilter.All(required => tags.Contains(required));
            return true;
        }).ToList();

        if (selectable.Count == 0)
            throw new InvalidOperationException("No selectable questions available");

        return selectable[Random.Shared.Next(selectable.Count)];
    }

    private async Task<KnowledgeQuestion> SelectTaskPickQuestion(GameNode node, CancellationToken ct)
    {
        var questionId = GameInstanceContext.NodeProperty(node, "question_id")!.GetValue<long>();
        return await _db.KnowledgeQuestions
            .Include(q => q.Options)
            .FirstAsync(q => q.Id == questionId, ct);
    }

    private async Task<KnowledgeQuestion?> GetConsequentialQuestion(long questionId, long? lastAnswerId, CancellationToken ct)
    {
        var question = await _db.KnowledgeQuestions
            .Include(q => q.Options)
            .FirstAsync(q => q.Id == questionId, ct);

        if (question.Type != "Knowledge::Questions::SimpleQuestion" || lastAnswerId is null)
            return null;

        var option = question.Options.FirstOrDefault(o => o.Id == lastAnswerId.Value);
        if (option?.Properties is null) return null;

        var consequentId = JsonNode.Parse(option.Properties)?["consequent_question_id"]?.GetValue<long?>();
        if (consequentId is null) return null;

        return await _db.KnowledgeQuestions
            .Include(q => q.Options)
            .FirstAsync(q => q.Id == consequentId.Value, ct);
    }

    private static JsonObject BuildQuestionProperty(KnowledgeQuestion question)
    {
        var options = new JsonArray();
        foreach (var opt in question.Options)
        {
            options.Add(new JsonObject
            {
                ["id"] = opt.Id,
                ["text"] = opt.Text,
                ["properties"] = opt.Properties is not null ? JsonNode.Parse(opt.Properties)?.DeepClone() : null
            });
        }

        return new JsonObject
        {
            ["_id"] = question.Id,
            ["type"] = question.Type,
            ["name"] = question.Name,
            ["text"] = question.Properties is not null
                ? JsonNode.Parse(question.Properties)?["text"]?.DeepClone()
                : null,
            ["options"] = options
        };
    }
}
