using ApiService.Interfaces.Integrations;
using ApiService.Interfaces.Services;
using ApiService.Models.Responses;

namespace ApiService.Services;

public sealed class CurrencyRateService(
    IExchangeRateApiIntegration exchangeRateApiIntegration)
    : ICurrencyRateService
{
    public async Task<ExchangeRateApiResponse> GetRatesAsync(
        string baseCurrency,
        CancellationToken cancellationToken)
    {
        return await exchangeRateApiIntegration.GetLatestRatesAsync(baseCurrency, cancellationToken);
    }
}
