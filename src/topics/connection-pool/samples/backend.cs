using System.Threading.Channels;

var app = WebApplication.Create(args);

// The pool: a waiting line with the open connections in it.
var pool = Channel.CreateUnbounded<PretendConnection>();
var size = app.Configuration.GetValue("DB_POOL_SIZE", 3);
for (var i = 0; i < size; i++)
    pool.Writer.TryWrite(await PretendConnection.OpenAsync());

app.MapGet("/api/bangles", async (HttpResponse response) =>
{
    PretendConnection db;
    using var limit = new CancellationTokenSource(TimeSpan.FromSeconds(3));
    try
    {
        db = await pool.Reader.ReadAsync(limit.Token);
    }
    catch (OperationCanceledException)
    {
        response.Headers.RetryAfter = "2";
        return Results.StatusCode(503);
    }

    try
    {
        return Results.Ok(await db.AskAsync("SELECT name, price FROM bangles"));
    }
    finally
    {
        pool.Writer.TryWrite(db);
    }
});

app.Run("http://0.0.0.0:3000");

record Bangle(string Name, int Price);

// A pretend database: connecting is slow, and a question is quick.
class PretendConnection
{
    public static async Task<PretendConnection> OpenAsync()
    {
        await Task.Delay(300);
        return new PretendConnection();
    }

    public async Task<Bangle[]> AskAsync(string question)
    {
        await Task.Delay(20);
        return [new Bangle("Red bangles", 40)];
    }
}
