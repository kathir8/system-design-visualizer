using System.Collections.Concurrent;
using System.Text.Json;
using System.Threading.Channels;

var app = WebApplication.Create();
var wishes = new Dictionary<string, string> { ["stock"] = "orders.new", ["report"] = "orders.*" };
var online = new ConcurrentDictionary<string, Channel<Order>>(); // the readers that are there

bool Fits(string wish, string topic) =>
    wish.EndsWith(".*") ? topic.StartsWith(wish[..^1]) : wish == topic;

void Publish(string topic, Order order)
{
    foreach (var (name, wish) in wishes)
        if (Fits(wish, topic) && online.TryGetValue(name, out var copies)) copies.Writer.TryWrite(order);
}

app.MapPost("/orders", (Order order) =>
{
    Publish("orders.new", order);
    return Results.Accepted();
});

app.MapPost("/payments", (Order order) =>
{
    Publish("orders.paid", order);
    return Results.Accepted();
});

app.MapGet("/events", async (string reader, HttpResponse answer, CancellationToken gone) =>
{
    var copies = online[reader] = Channel.CreateUnbounded<Order>();
    try
    {
        answer.ContentType = "text/event-stream";
        await answer.Body.FlushAsync(gone);
        await foreach (var order in copies.Reader.ReadAllAsync(gone))
        {
            await answer.WriteAsync($"data: {JsonSerializer.Serialize(order, JsonSerializerOptions.Web)}\n\n", gone);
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
