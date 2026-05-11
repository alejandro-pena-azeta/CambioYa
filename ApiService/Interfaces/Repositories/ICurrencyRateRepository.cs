using ApiService.Models.Entities;

namespace ApiService.Interfaces.Repositories;

public interface ICurrencyRateRepository
{
    Task<IReadOnlyList<CurrencyRate>> GetAllAsync(CancellationToken cancellationToken);
    Task<CurrencyRate?> GetByCodeAsync(string currencyCode, CancellationToken cancellationToken);
    Task SeedAsync(CancellationToken cancellationToken);
}
