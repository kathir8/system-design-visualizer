using System.Collections.Concurrent;
using System.Text.Json;
using System.Threading.Channels;

var app = WebApplication.Create();
string[] list = ["stock", "bill"];
var online = new ConcurrentDictionary<string, Channel<Order>>(); // the readers that are there

void Publish(Order order)
{
    foreach (var name in list)
    {
        if (!online.TryGetValue(name, out var copies)) continue; // nobody is there, and this copy is lost
        copies.Writer.TryWrite(order);
    }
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
