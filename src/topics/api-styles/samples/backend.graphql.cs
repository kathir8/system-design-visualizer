// Uses the packages "HotChocolate.AspNetCore" and "HotChocolate.Types.Analyzers".
[assembly: Module("Types")]

var builder = WebApplication.CreateBuilder(args);

builder.AddGraphQL()
    .AddTypes()
    // A list inside a list inside a list: more than 5 levels are not taken.
    .AddMaxExecutionDepthRule(5);

var app = builder.Build();
// Always the same address: /graphql
app.MapGraphQL();
app.Run("http://0.0.0.0:3000");

// Everything a list may ask for. GetBooks becomes "books", and Name becomes "name".
public record Book(string Name, int Price, int Pages);

[QueryType]
public static partial class Query
{
    private static readonly Dictionary<int, Book[]> Sets = new()
    {
        [5] = [new("Maths 5", 90, 180), new("Tamil 5", 80, 160)],
        [6] = [new("Maths 6", 95, 200), new("Tamil 6", 85, 170)],
    };

    // We give the full books. The library packs only the parts that are on the list.
    public static Book[] GetBooks(int grade) => Sets.GetValueOrDefault(grade, []);
}
