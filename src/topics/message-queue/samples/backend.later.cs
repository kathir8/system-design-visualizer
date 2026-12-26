using System.Threading.Channels;

var app = WebApplication.Create(args);
var queue = Channel.CreateUnbounded<Order>();
var paid = new HashSet<string>(); // the seats that are paid. A real app asks its database

app.MapPost("/orders", (Order order) =>
{
    _ = PutLater(order, TimeSpan.FromMinutes(10)); // ten minutes to pay
    return Results.Accepted(); // 202: we have it, the work comes later
});

async Task PutLater(Order order, TimeSpan wait)
{
    await Task.Delay(wait);
    queue.Writer.TryWrite(order);
}

async Task Worker()
{
    await foreach (var order in queue.Reader.ReadAllAsync())
    {
        var state = paid.Contains(order.Seat) ? "is paid" : "is free again";
        Console.WriteLine($"Seat {order.Seat} {state}");
    }
}

_ = Worker();
app.Run("http://localhost:3000");

record Order(string Seat, DateTime StartsAt);
