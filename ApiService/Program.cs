using ApiService.Setups;
using Serilog;
using Serilog.Events;

var builder = WebApplication.CreateBuilder(args);

var logsDirectory = Path.Combine(builder.Environment.ContentRootPath, "Logs");
Directory.CreateDirectory(logsDirectory);

builder.Host.UseSerilog((context, services, loggerConfiguration) =>
{
    loggerConfiguration
        .ReadFrom.Configuration(context.Configuration)
        .Enrich.FromLogContext()
        .WriteTo.File(
            path: Path.Combine(logsDirectory, "errors-.log"),
            restrictedToMinimumLevel: LogEventLevel.Error,
            rollingInterval: RollingInterval.Day,
            shared: true);
});

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddCambioYaCors();
builder.Services.AddCambioYaIntegrations(builder.Configuration);
builder.Services.AddCambioYaPersistence();
builder.Services.AddCambioYaServices();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

if (!app.Environment.IsDevelopment())
{
    app.UseHttpsRedirection();
}

app.UseCors("CambioYaPortal");

app.UseAuthorization();

app.MapControllers();

await app.SeedCambioYaDataAsync();

app.Run();
