using System.Threading.Channels;

var app = WebApplication.Create(args);
var queue = Channel.CreateUnbounded<Order>();
var dead = new List<Order>(); // a person looks at these

app.MapPost("/orders", (Order order) =>
{
    queue.Writer.TryWrite(order);
    return Results.Accepted(); // 202: we have it, the work comes later
});

async Task Worker(int number)
{
    await foreach (var order in queue.Reader.ReadAllAsync())
    {
        try { await MakeTicket(order, number); }
        catch when (order.Tries < 2) { queue.Writer.TryWrite(order with { Tries = order.Tries + 1 }); }
        catch { lock (dead) dead.Add(order); }
    }
}

// Three workers take from one queue. Each order goes to only one of them.
for (var number = 1; number <= 3; number++) _ = Worker(number);
app.Run("http://localhost:3000");

static async Task MakeTicket(Order order, int number)
{
    await Task.Delay(1000); // draw the ticket and send the mail here
    Console.WriteLine($"Worker {number}: ticket for seat {order.Seat}");
}

record Order(string Seat, DateTime StartsAt, int Tries = 0);
