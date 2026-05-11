using ApiService.Models.Entities;
using ApiService.Utilities;
using ApiService.Interfaces.Repositories;
using ApiService.DbContexts;
using Microsoft.EntityFrameworkCore;

namespace ApiService.Setups;

public static class ApplicationBuilderExtensions
{
    public static async Task SeedCambioYaDataAsync(this WebApplication app)
    {
        using var scope = app.Services.CreateScope();
        var dbContext = scope.ServiceProvider.GetRequiredService<CambioYaDbContext>();
        var currencyRateRepository = scope.ServiceProvider.GetRequiredService<ICurrencyRateRepository>();

        var databaseDirectory = Path.Combine(app.Environment.ContentRootPath, "DataBase");
        Directory.CreateDirectory(databaseDirectory);

        await dbContext.Database.EnsureCreatedAsync(CancellationToken.None);

        if (!await dbContext.CurrencyDefinitions.AnyAsync())
        {
            var definitions = CurrencyCatalog.SupportedCurrencies.Values
                .Select(currency => new CurrencyDefinition
                {
                    Id = Guid.NewGuid(),
                    CurrencyCode = currency.Code,
                    CurrencyName = currency.Name,
                })
                .ToList();

            dbContext.CurrencyDefinitions.AddRange(definitions);
            await dbContext.SaveChangesAsync(CancellationToken.None);
        }

        await currencyRateRepository.SeedAsync(CancellationToken.None);
    }
}
