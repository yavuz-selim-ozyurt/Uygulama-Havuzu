# SBB Uygulama Havuzu – EF Core + Todo CRUD (NET 8)
Bu paket, DbContext kaydı ve Todo CRUD Controller'ı dahil hazır gelir.

## 1) Proje Yapısı
- WebAPI (.NET 8)
- Application (.NET 8)
- Domain (.NET 8)
- Infrastructure (.NET 8)
- tests/Bmi.Tests (xUnit)

## 2) EF Core + PostgreSQL
`WebAPI/Program.cs` içinde:
```csharp
builder.Services.AddDbContext<AppDbContext>(opt =>
    opt.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));
builder.Services.AddScoped<ITodoRepository, TodoRepository>();
```
`appsettings.json` içinde bağlantıyı düzenleyin:
```json
"ConnectionStrings": {
  "DefaultConnection": "Host=localhost;Port=5432;Database=sbb_app;Username=postgres;Password=postgres"
}
```

## 3) Migration Adımları
Terminal (WebAPI klasörü içinde):
```bash
dotnet tool install --global dotnet-ef
dotnet add package Microsoft.EntityFrameworkCore.Tools
dotnet ef migrations add InitialCreate -p ../Infrastructure/Infrastructure.csproj -s WebAPI.csproj -o ../Infrastructure/Persistence/Migrations
dotnet ef database update -p ../Infrastructure/Infrastructure.csproj -s WebAPI.csproj
```
> `-p` (migrations assembly) Infrastructure, `-s` (startup) WebAPI.

## 4) Todo API
- `GET    /api/todo` — tüm liste
- `GET    /api/todo/{id}`
- `POST   /api/todo` — body: `{ "title": "string", "isDone": false }`
- `PUT    /api/todo/{id}`
- `DELETE /api/todo/{id}`

## 5) Notlar
- PostgreSQL kurulu değilse API ayağa kalkar ama Todo isteklerinde bağlantı hatası alırsınız.
- Swagger üzerinden test edebilirsiniz.
- Hava Durumu endpoint'i placeholder olarak duruyor.
