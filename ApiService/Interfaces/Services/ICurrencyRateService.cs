using ApiService.Models.Responses;

namespace ApiService.Interfaces.Services;

public interface ICurrencyRateService
{
    Task<ExchangeRateApiResponse> GetRatesAsync(string baseCurrency, CancellationToken cancellationToken);
}
