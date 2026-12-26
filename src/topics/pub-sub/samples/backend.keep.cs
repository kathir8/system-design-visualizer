using System.Text.Json;
using System.Threading.Channels;

var app = WebApplication.Create();
var room = new BoundedChannelOptions(1000) { FullMode = BoundedChannelFullMode.DropOldest };
var boxes = new Dictionary<string, Channel<Order>>
{
    ["stock"] = Channel.CreateBounded<Order>(room),
    ["bill"] = Channel.CreateBounded<Order>(room),
};

void Publish(Order order)
{
    foreach (var box in boxes.Values) box.Writer.TryWrite(order);
}

app.MapPost("/orders", (Order order) =>
{
    Publish(order);
    return Results.Accepted();
});

app.MapGet("/events", async (string reader, HttpResponse answer, CancellationToken gone) =>
{
    if (!boxes.TryGetValue(reader, out var box)) return;
    answer.ContentType = "text/event-stream";
    await answer.Body.FlushAsync(gone);
    await foreach (var order in box.Reader.ReadAllAsync(gone))
    {
        await answer.WriteAsync($"data: {JsonSerializer.Serialize(order, JsonSerializerOptions.Web)}\n\n", gone);
        await answer.Body.FlushAsync(gone);
    }
});

app.Run();

record Order(int Id, string City);
