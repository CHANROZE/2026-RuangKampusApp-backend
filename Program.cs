using System.Linq;
using RuangKampusApi.Models;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<RuangKampusApi.Data.ApplicationDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer(); // Tambahkan ini
builder.Services.AddSwaggerGen();
var app = builder.Build();
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseDefaultFiles();
app.UseStaticFiles();


// 🔹 DATA SEMENTARA (IN-MEMORY)
var peminjamanList = new List<Peminjaman>();
var idCounter = 1;


// 🔹 GET ALL
app.MapGet("/api/peminjaman", () =>
{
    return peminjamanList;
});


// 🔹 POST (TAMBAH DATA)
app.MapPost("/api/peminjaman", (Peminjaman data) =>
{
    data.Id = idCounter++;
    data.Status = "Menunggu";
    peminjamanList.Add(data);

    return Results.Ok(data);
});


// 🔹 UPDATE STATUS
app.MapPut("/api/peminjaman/{id}/status", (int id, string status) =>
{
    var item = peminjamanList.FirstOrDefault(x => x.Id == id);
    if (item == null) return Results.NotFound();

    item.Status = status;
    return Results.Ok(item);
});


// 🔹 DELETE
app.MapDelete("/api/peminjaman/{id}", (int id) =>
{
    var item = peminjamanList.FirstOrDefault(x => x.Id == id);
    if (item == null) return Results.NotFound();

    peminjamanList.Remove(item);
    return Results.Ok();
});

// 🔐 LOGIN API (SIMULASI USER)
app.MapPost("/api/auth/login", (LoginRequest req) =>
{
    // USER SIMULASI
    if (req.Username == "user" && req.Password == "123")
    {
        return Results.Ok(new
        {
            username = "user",
            role = "user"
        });
    }

    // ADMIN SIMULASI
    if (req.Username == "admin" && req.Password == "123")
    {
        return Results.Ok(new
        {
            username = "admin",
            role = "admin"
        });
    }

    return Results.Unauthorized();
});

app.Run();



