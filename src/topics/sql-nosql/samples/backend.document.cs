using MongoDB.Bson;
using MongoDB.Driver;

var app = WebApplication.CreateBuilder(args).Build();
// The address of the database comes from outside. Never write it in the code.
var address = app.Configuration["DATABASE_URL"]!;
var trips = new MongoClient(address).GetDatabase("travel").GetCollection<BsonDocument>("trips");

app.MapGet("/api/trips/{name}", async (string name) =>
{
    var sameName = Builders<BsonDocument>.Filter.Eq("name", name);
    var trip = await trips.Find(sameName).FirstOrDefaultAsync();
    if (trip is null) return Results.NotFound();
    trip.Remove("_id");
    return Results.Text(trip.ToJson(), "application/json");
});

app.Run("http://0.0.0.0:3000");
