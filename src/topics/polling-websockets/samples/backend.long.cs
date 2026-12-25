var app = WebApplication.Create(args);

// Every 4 seconds one more cycle is ready.
var board = new Board();
using var clock = new Timer(_ => board.Add(), null, 4000, 4000);

app.MapGet("/wait", async (int after, HttpResponse response, CancellationToken gone) =>
{
    response.Headers.CacheControl = "no-store";
    var (fresh, bell) = board.After(after);
    if (fresh.Length > 0) return Results.Json(fresh);

    // No news yet: do not answer. Wait for the bell. The thread is free for others.
    // After 25 quiet seconds, or when the page is closed, stop waiting.
    await Task.WhenAny(bell, Task.Delay(TimeSpan.FromSeconds(25), gone));
    return Results.Json(board.After(after).Fresh);
});

app.Run("http://0.0.0.0:3000");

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
