// Uses the package "Grpc.AspNetCore".
// The code book. Both sides have the same file, shop.proto. The project file lists it as <Protobuf Include="shop.proto" />:
//   syntax = "proto3";
//   service Store { rpc GetBooks (BookRequest) returns (BookList); }
//   message BookRequest { int32 grade = 1; }
//   message BookList { repeated Book books = 1; }
//   message Book { string name = 1; int32 price = 2; int32 pages = 3; }
using Grpc.Core;
using Grpc.Net.Client;
using Microsoft.AspNetCore.Server.Kestrel.Core;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddGrpc();
builder.WebHost.ConfigureKestrel(server =>
{
    server.ListenAnyIP(3000); // JSON, for the page
    server.ListenAnyIP(50051, port => port.Protocols = HttpProtocols.Http2); // gRPC, for the store room
});
var app = builder.Build();

// The store room. Usually this is another server.
app.MapGrpcService<StoreRoom>();

// The shop. For the page it speaks JSON, and with the store room it speaks gRPC.
var client = new Store.StoreClient(GrpcChannel.ForAddress("http://localhost:50051"));
app.MapGet("/books/{grade:int}", async (int grade) =>
{
    try
    {
        // It looks like a normal function, but the work happens in the store room.
        var answer = await client.GetBooksAsync(new BookRequest { Grade = grade }, deadline: DateTime.UtcNow.AddSeconds(2));
        return Results.Json(answer.Books.Select(b => new { b.Name, b.Price, b.Pages }));
    }
    catch (RpcException e)
    {
        return Results.StatusCode(e.StatusCode == StatusCode.NotFound ? 404 : 502);
    }
});

app.Run();

class StoreRoom : Store.StoreBase
{
    static readonly Dictionary<int, Book[]> Sets = new()
    {
        [5] = [new() { Name = "Maths 5", Price = 90, Pages = 180 }, new() { Name = "Tamil 5", Price = 80, Pages = 160 }],
        [6] = [new() { Name = "Maths 6", Price = 95, Pages = 200 }, new() { Name = "Tamil 6", Price = 85, Pages = 170 }],
    };

    public override Task<BookList> GetBooks(BookRequest request, ServerCallContext context)
    {
        if (!Sets.TryGetValue(request.Grade, out var books)) throw new RpcException(new Status(StatusCode.NotFound, "No such class"));
        var list = new BookList();
        list.Books.AddRange(books);
        return Task.FromResult(list);
    }
}
