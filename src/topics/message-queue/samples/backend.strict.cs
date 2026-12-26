using System.Threading.Channels;

var app = WebApplication.Create(args);
var queue = Channel.CreateUnbounded<Order>(new() { SingleReader = true });

app.MapPost("/orders", (Order order) =>
{
    queue.Writer.TryWrite(order);
    return Results.Accepted(); // 202: we have it, the work comes later
});

// Only one worker. The next order starts when this one is done.
async Task Worker()
{
    await foreach (var order in queue.Reader.ReadAllAsync())
    {
        for (var tries = 1; tries <= 3; tries++)
        {
            try { await MakeTicket(order); break; }
            catch (Exception e) { Console.WriteLine($"Try {tries}: {e.Message}"); }
        }
    }
}

_ = Worker();
app.Run("http://localhost:3000");

static async Task MakeTicket(Order order)
{
    await Task.Delay(1000); // draw the ticket and send the mail here
    Console.WriteLine($"Ticket for seat {order.Seat}");
}

record Order(string Seat, DateTime StartsAt);
