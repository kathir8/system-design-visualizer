using System.Net.ServerSentEvents;
using System.Runtime.CompilerServices;
using Microsoft.AspNetCore.Mvc;

var app = WebApplication.Create(args);

// Every 4 seconds one more cycle is ready.
var board = new Board();
using var clock = new Timer(_ => board.Add(), null, 4000, 4000);

// After a break, the browser says which news came last.
app.MapGet("/events", ([FromHeader(Name = "Last-Event-ID")] int? last, int after, CancellationToken gone) =>
    TypedResults.ServerSentEvents(Listen(last ?? after, gone)));

app.Run("http://0.0.0.0:3000");

// This loop ends only when the page is closed. Until then, the answer stays open.
async IAsyncEnumerable<SseItem<string>> Listen(int last, [EnumeratorCancellation] CancellationToken gone)
{
    while (true)
    {
        var (fresh, bell) = board.After(last);
        foreach (var item in fresh)
        {
            last = item.Id;
            yield return new SseItem<string>(item.Text) { EventId = $"{item.Id}" };
        }
        await bell.WaitAsync(gone);
    }
}

record News(int Id, string Text);

// All news, and a bell that rings when there is more.
class Board
{
    private readonly List<News> all = [];
    private TaskCompletionSource bell = NewBell();
    private static TaskCompletionSource NewBell() => new(TaskCreationOptions.RunContinuationsAsynchronously);

    public (News[] Fresh, Task Bell) After(int id)
    {
        lock (all) return (all.Where(item => item.Id > id).ToArray(), bell.Task);
    }
    public void Add()
    {
        lock (all)
        {
            all.Add(new(all.Count + 1, $"Cycle {all.Count + 1} is ready"));
            bell.SetResult();
            bell = NewBell();
        }
    }
}
