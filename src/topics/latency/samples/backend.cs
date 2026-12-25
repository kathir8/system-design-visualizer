using System.Diagnostics;
using System.Globalization;
using System.Text;

var app = WebApplication.CreateBuilder(args).Build();

// Four requests are worked on at the same time. The others wait in line.
var workers = new SemaphoreSlim(4);

app.MapPost("/api/iron", async () =>
{
    var start = Stopwatch.GetTimestamp();
    await workers.WaitAsync();
    try
    {
        await Task.Delay(100); // the work itself: 100 ms
    }
    finally
    {
        workers.Release();
    }
    Numbers.Measure(Stopwatch.GetElapsedTime(start).TotalSeconds);
    return new { Ready = true };
});

// Prometheus reads this page every few seconds.
app.MapGet("/metrics", () => Results.Text(Numbers.Page(), "text/plain; version=0.0.4"));

app.Run("http://localhost:3000");

// Count how many answers took at most 0.15 seconds, at most 0.2 seconds, and so on.
static class Numbers
{
    static readonly double[] Limits = [0.15, 0.2, 0.3, 0.5, 1, 2, 5, double.PositiveInfinity];
    static readonly long[] Within = new long[Limits.Length];
    static double sum;

    public static void Measure(double seconds)
    {
        lock (Within)
        {
            sum += seconds;
            for (var i = 0; i < Limits.Length; i++)
                if (seconds <= Limits[i]) Within[i]++;
        }
    }

    public static string Page()
    {
        lock (Within)
        {
            var page = new StringBuilder("# TYPE iron_seconds histogram\n");
            for (var i = 0; i < Limits.Length; i++)
            {
                var limit = double.IsInfinity(Limits[i]) ? "+Inf" : Limits[i].ToString(CultureInfo.InvariantCulture);
                page.Append($"iron_seconds_bucket{{le=\"{limit}\"}} {Within[i]}\n");
            }
            page.Append(CultureInfo.InvariantCulture, $"iron_seconds_sum {sum}\n");
            page.Append($"iron_seconds_count {Within[^1]}\n");
            return page.ToString();
        }
    }
}
