using ApiService.Models.Responses;

namespace ApiService.Interfaces.Integrations;

public interface IExchangeRateApiIntegration
{
    Task<ExchangeRateApiResponse> GetLatestRatesAsync(string baseCurrency, CancellationToken cancellationToken);
}
