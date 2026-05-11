using ApiService.DbContexts;
using ApiService.Interfaces.Repositories;
using ApiService.Models.Entities;
using Microsoft.EntityFrameworkCore;

namespace ApiService.Repositories;

public sealed class CurrencyRateRepository(CambioYaDbContext dbContext) : ICurrencyRateRepository
{
    public async Task<IReadOnlyList<CurrencyRate>> GetAllAsync(CancellationToken cancellationToken)
    {
        return await dbContext.CurrencyRates
            .AsNoTracking()
            .OrderBy(rate => rate.CurrencyCode)
            .ToListAsync(cancellationToken);
    }

    public async Task<CurrencyRate?> GetByCodeAsync(string currencyCode, CancellationToken cancellationToken)
    {
        var normalizedCode = currencyCode.Trim().ToUpperInvariant();

        return await dbContext.CurrencyRates
            .AsNoTracking()
            .FirstOrDefaultAsync(rate => rate.CurrencyCode == normalizedCode, cancellationToken);
    }

    public async Task SeedAsync(CancellationToken cancellationToken)
    {
        if (await dbContext.CurrencyRates.AnyAsync(cancellationToken))
        {
            return;
        }

        var updatedAt = DateTimeOffset.UtcNow;

        dbContext.CurrencyRates.AddRange(
            new CurrencyRate
            {
                Id = Guid.NewGuid(),
                CurrencyCode = "ARS",
                CurrencyName = "Peso argentino",
                BuyRate = 6.95m,
                SellRate = 7.45m,
                UpdatedAt = updatedAt,
            },
            new CurrencyRate
            {
                Id = Guid.NewGuid(),
                CurrencyCode = "BRL",
                CurrencyName = "Real brasileno",
                BuyRate = 1320m,
                SellRate = 1380m,
                UpdatedAt = updatedAt,
            },
            new CurrencyRate
            {
                Id = Guid.NewGuid(),
                CurrencyCode = "EUR",
                CurrencyName = "Euro",
                BuyRate = 8050m,
                SellRate = 8350m,
                UpdatedAt = updatedAt,
            },
            new CurrencyRate
            {
                Id = Guid.NewGuid(),
                CurrencyCode = "JPY",
                CurrencyName = "Japanese Yen",
                BuyRate = 47.50m,
                SellRate = 47.75m,
                UpdatedAt = updatedAt,
            },
            new CurrencyRate
            {
                Id = Guid.NewGuid(),
                CurrencyCode = "PYG",
                CurrencyName = "Guarani paraguayo",
                BuyRate = 1m,
                SellRate = 1m,
                UpdatedAt = updatedAt,
            },
            new CurrencyRate
            {
                Id = Guid.NewGuid(),
                CurrencyCode = "USD",
                CurrencyName = "Dolar estadounidense",
                BuyRate = 7350m,
                SellRate = 7480m,
                UpdatedAt = updatedAt,
            });

        await dbContext.SaveChangesAsync(cancellationToken);
    }
}
