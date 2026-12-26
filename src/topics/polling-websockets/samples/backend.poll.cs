using System.Collections.Concurrent;

var app = WebApplication.Create(args);

// Every 4 seconds one more cycle is ready.
var news = new ConcurrentQueue<News>();
using var clock = new Timer(_ => news.Enqueue(new(news.Count + 1, $"Cycle {news.Count + 1} is ready")), null, 4000, 4000);

app.MapGet("/news", (int after, HttpResponse response) =>
{
    // Nobody on the way may keep a copy, because an old "Not yet" would be wrong.
    response.Headers.CacheControl = "no-store";

    // Only what this page does not have yet.
    var fresh = news.Where(item => item.Id > after).ToArray();
    // Always answer at once, even if the list is empty.
    return Results.Json(fresh);
});

app.Run("http://0.0.0.0:3000");

record News(int Id, string Text);
