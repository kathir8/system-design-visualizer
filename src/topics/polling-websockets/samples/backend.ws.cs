using System.Net.WebSockets;
using System.Text;
using System.Text.Json;

var app = WebApplication.Create(args);
app.UseWebSockets();

// Every 4 seconds one more cycle is ready.
var board = new Board();
using var clock = new Timer(_ => board.Add(), null, 4000, 4000);

app.Map("/talk", async (HttpContext context, int after) =>
{
    if (!context.WebSockets.IsWebSocketRequest) { context.Response.StatusCode = 400; return; }

    // It starts as a normal request. This line turns it into an open line.
    using var socket = await context.WebSockets.AcceptWebSocketAsync();
    using var stop = CancellationTokenSource.CreateLinkedTokenSource(context.RequestAborted);
    var turn = new SemaphoreSlim(1); // only one message can be sent at a time

    // Both sides talk at the same time, so there are two loops.
    try { await await Task.WhenAny(Tell(), Hear()); }
    catch (Exception e) when (e is WebSocketException or OperationCanceledException) { } // the line broke
    stop.Cancel();

    async Task Tell()
    {
        while (true)
        {
            var (fresh, bell) = board.After(after);
            foreach (var item in fresh) { await Send(item); after = item.Id; }
            await bell.WaitAsync(stop.Token);
        }
    }
    async Task Hear()
    {
        var buffer = new byte[1024];
        while (true)
        {
            var got = await socket.ReceiveAsync(buffer, stop.Token);
            if (got.MessageType == WebSocketMessageType.Close) return;
            await Send(new { text = $"OK: {Encoding.UTF8.GetString(buffer, 0, got.Count)}" });
        }
    }
    async Task Send(object message)
    {
        await turn.WaitAsync(stop.Token);
        try { await socket.SendAsync(JsonSerializer.SerializeToUtf8Bytes(message, JsonSerializerOptions.Web), WebSocketMessageType.Text, true, stop.Token); }
        finally { turn.Release(); }
    }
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
