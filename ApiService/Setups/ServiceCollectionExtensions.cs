using ApiService.DbContexts;
using ApiService.Integrations;
using ApiService.Interfaces.Integrations;
using ApiService.Interfaces.Repositories;
using ApiService.Interfaces.Services;
using ApiService.Models.Options;
using ApiService.Repositories;
using ApiService.Services;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

namespace ApiService.Setups;

public static class ServiceCollectionExtensions
{
    public static IServiceCollection AddCambioYaIntegrations(
        this IServiceCollection services,
        IConfiguration configuration)
    {
        services.Configure<ExchangeRateApiOptions>(configuration.GetSection("ExchangeRateApi"));

        services.AddHttpClient<IExchangeRateApiIntegration, ExchangeRateApiIntegration>((sp, client) =>
        {
            var options = sp.GetRequiredService<IOptions<ExchangeRateApiOptions>>().Value;
            client.BaseAddress = new Uri(options.BaseUrl.TrimEnd('/') + "/");
        });

        return services;
    }

    public static IServiceCollection AddCambioYaPersistence(this IServiceCollection services)
    {
        services.AddDbContext<CambioYaDbContext>((sp, options) =>
        {
            var configuration = sp.GetRequiredService<IConfiguration>();
            var connectionString = configuration.GetConnectionString("CambioYaDb") ?? "Data Source=DataBase/CambioYa.db";

            options.UseSqlite(connectionString);
        });

        services.AddScoped<IQuoteRepository, QuoteRepository>();
        services.AddScoped<ICurrencyRateRepository, CurrencyRateRepository>();

        return services;
    }

    public static IServiceCollection AddCambioYaServices(this IServiceCollection services)
    {
        services.AddScoped<ICurrencyRateService, CurrencyRateService>();
        services.AddScoped<ICurrencyConversionService, CurrencyConversionService>();
        services.AddScoped<ICurrencyOptionService, CurrencyOptionService>();
        services.AddScoped<IQuoteService, QuoteService>();

        return services;
    }

    public static IServiceCollection AddCambioYaCors(this IServiceCollection services)
    {
        services.AddCors(options =>
        {
            options.AddPolicy("CambioYaPortal", policy =>
            {
                policy
                    .WithOrigins("http://localhost:5173", "http://127.0.0.1:5173")
                    .AllowAnyHeader()
                    .AllowAnyMethod();
            });
        });

        return services;
    }
}
