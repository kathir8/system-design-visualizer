using System.Text.Json;

var builder = WebApplication.CreateBuilder(args);
// If C# itself says no, for example to broken text, the app gets 400 and a message.
builder.Services.Configure<RouteHandlerOptions>(o => o.ThrowOnBadRequest = false);
var app = builder.Build();
app.UseStatusCodePages(c => c.HttpContext.Response.WriteAsJsonAsync(new { Message = "I cannot read this" }));

var parcels = new List<Parcel>(); // hidden inside: no app can touch this list

IResult Save(Order order)
{
    lock (parcels)
    {
        var parcel = new Parcel(parcels.Count + 1, order.Address!, order.Pin, "Salem");
        parcels.Add(parcel);
        return Results.Created($"/api/parcels/{parcel.No}", new { parcel.No, parcel.Place });
    }
}
IResult Missing(string what) => Results.BadRequest(new { Message = $"The {what} is missing" });

// The board: these lines are the API.
var api = app.MapGroup("/api");

api.MapPost("/v1/parcels", (Order order) =>
    string.IsNullOrEmpty(order.Address) ? Missing("address") : Save(order));

api.MapPost("/v2/parcels", (Order order) =>
    string.IsNullOrEmpty(order.Address) ? Missing("address")
    : string.IsNullOrEmpty(order.Pin) ? Missing("PIN code")
    : Save(order));

api.MapGet("/parcels/{no:int}", (int no) =>
{
    var parcel = parcels.Find(p => p.No == no);
    return parcel is null
        ? Results.NotFound(new { Message = "No parcel has this number" })
        : Results.Ok(new { parcel.No, parcel.Place });
});

api.MapGet("/price", (double? kg) =>
    kg > 0 ? Results.Ok(new { Price = 30 + 15 * kg }) : Missing("weight"));

// One trip for everything: ask two APIs at the same time, and send one answer.
var http = new HttpClient();
async Task<JsonElement> Ask(string path) =>
    await (await http.GetAsync($"http://localhost:3000/api{path}")).Content.ReadFromJsonAsync<JsonElement>();

api.MapGet("/all", async (int no, double kg) =>
{
    var answers = await Task.WhenAll(Ask($"/parcels/{no}"), Ask($"/price?kg={kg}"));
    return Results.Ok(new { Parcel = answers[0], Cost = answers[1] });
});

app.MapFallback("/{**path}", () => Results.NotFound(new { Message = "This is not on the board" }));

app.Run("http://localhost:3000");

record Order(string? Address, string? Pin);
record Parcel(int No, string Address, string? Pin, string Place);
