using StackExchange.Redis;

var app = WebApplication.CreateBuilder(args).Build();
// The address of the database comes from outside. Never write it in the code.
// It is only the name of the machine and its port, like name:6379
var address = app.Configuration["DATABASE_URL"]!;
var redis = await ConnectionMultiplexer.ConnectAsync(address);
var db = redis.GetDatabase();

app.MapGet("/api/trips/{name}", async (string name) =>
{
    string? text = await db.StringGetAsync($"trip:{name}");
    return text is null ? Results.NotFound() : Results.Text(text, "application/json");
});

app.Run("http://0.0.0.0:3000");
