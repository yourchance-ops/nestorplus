using Microsoft.EntityFrameworkCore;
using Yourchance.Game.API.Data;
using Yourchance.Game.API.Services.Game;

var builder = WebApplication.CreateBuilder(args);
var isDev = builder.Environment.IsDevelopment();
var ingressPort = builder.Configuration["PORT"];
if (!string.IsNullOrEmpty(ingressPort))
    builder.WebHost.UseSetting(WebHostDefaults.HttpPortsKey, ingressPort);

// ── EF Core ───────────────────────────────────────────────────────────────
builder.Services.AddDbContext<GameDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection"))
           .UseSnakeCaseNamingConvention());

// ── Game services ─────────────────────────────────────────────────────────
builder.Services.AddScoped<GameEngine>();

// ── Session ───────────────────────────────────────────────────────────────
builder.Services.AddDistributedMemoryCache();
builder.Services.AddSession(options =>
{
    options.Cookie.Name = ".Yourchance.Session";
    options.IdleTimeout = TimeSpan.FromHours(24);
    options.Cookie.HttpOnly = true;
    options.Cookie.IsEssential = true;
    options.Cookie.SameSite = SameSiteMode.Lax;
    // In dev allow HTTP (Vite proxy); in prod require HTTPS
    options.Cookie.SecurePolicy = isDev
        ? CookieSecurePolicy.None
        : CookieSecurePolicy.Always;
});

// ── CORS (for direct API access in dev; not needed in prod same-origin) ───
var allowedOrigins = builder.Configuration
    .GetSection("Cors:AllowedOrigins").Get<string[]>() ?? [];

builder.Services.AddCors(options =>
    options.AddDefaultPolicy(policy =>
        policy.WithOrigins(allowedOrigins)
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials()));

builder.Services.AddControllers();

var app = builder.Build();

app.UseCors();

// ── Static files (built React SPA in wwwroot/) ────────────────────────────
app.UseDefaultFiles();   // serves index.html for /
app.UseStaticFiles();

// ── API routes ────────────────────────────────────────────────────────────
app.UseSession();
app.MapControllers();

// ── SPA fallback — all non-API routes serve index.html ───────────────────
app.MapFallbackToFile("index.html");

app.Run();
