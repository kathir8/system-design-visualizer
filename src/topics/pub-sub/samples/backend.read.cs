using System.Collections.Concurrent;
using System.Text.Json;
using System.Threading.Channels;

var app = WebApplication.Create();
var rules = new Dictionary<string, Func<Order, bool>>
{
    ["stock"] = order => true,
    ["chennai"] = order => order.City == "Chennai",
};
var online = new ConcurrentDictionary<string, Channel<Order>>(); // the readers that are there

void Publish(Order order)
{
    foreach (var (name, wants) in rules)
        if (wants(order) && online.TryGetValue(name, out var copies)) copies.Writer.TryWrite(order);
}

app.MapPost("/orders", (Order order) =>
{
    Publish(order);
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
