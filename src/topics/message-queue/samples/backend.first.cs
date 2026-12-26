using System.Threading.Channels;

var app = WebApplication.Create(args);
// The show that starts first comes first. This needs .NET 9 or newer.
var queue = Channel.CreateUnboundedPrioritized<Order>(new()
{
    Comparer = Comparer<Order>.Create((a, b) => a.StartsAt.CompareTo(b.StartsAt)),
});

app.MapPost("/orders", (Order order) =>
{
    queue.Writer.TryWrite(order);
    return Results.Accepted(); // 202: we have it, the work comes later
});

async Task Worker()
{
    await foreach (var order in queue.Reader.ReadAllAsync())
    {
        try { await MakeTicket(order); }
        catch (Exception e) { Console.WriteLine($"Seat {order.Seat}: {e.Message}"); }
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
