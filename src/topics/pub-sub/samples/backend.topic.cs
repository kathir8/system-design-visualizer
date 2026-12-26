using System.Collections.Concurrent;
using System.Text.Json;
using System.Threading.Channels;

var app = WebApplication.Create();
var lists = new Dictionary<string, string[]>
{
    ["orders"] = ["stock", "bill"],
    ["reviews"] = ["rating"],
};
var online = new ConcurrentDictionary<string, Channel<object>>(); // the readers that are there

void Publish(string topic, object message)
{
    foreach (var name in lists[topic])
        if (online.TryGetValue(name, out var copies)) copies.Writer.TryWrite(message);
}

app.MapPost("/orders", (Order order) =>
{
    Publish("orders", order);
    return Results.Accepted();
});

app.MapPost("/reviews", (Review review) =>
{
    Publish("reviews", review);
    return Results.Accepted();
});

app.MapGet("/events", async (string reader, HttpResponse answer, CancellationToken gone) =>
{
    var copies = online[reader] = Channel.CreateUnbounded<object>();
    try
    {
        answer.ContentType = "text/event-stream";
        await answer.Body.FlushAsync(gone);
        await foreach (var message in copies.Reader.ReadAllAsync(gone))
        {
            await answer.WriteAsync($"data: {JsonSerializer.Serialize(message, JsonSerializerOptions.Web)}\n\n", gone);
            await answer.Body.FlushAsync(gone);
        }
    }
    finally
    {
        online.TryRemove(new(reader, copies));
    }
});

app.Run();

record Order(int Id, string City);
record Review(int Id, int Stars);
