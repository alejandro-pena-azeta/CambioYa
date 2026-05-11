using ApiService.Interfaces.Integrations;
using ApiService.Interfaces.Services;
using ApiService.Models.Requests;
using ApiService.Models.Responses;

namespace ApiService.Services;

public sealed class CurrencyConversionService(
    IExchangeRateApiIntegration exchangeRateApiIntegration)
    : ICurrencyConversionService
{
    public async Task<ConversionResponse?> ConvertAsync(
        ConversionRequest request,
        CancellationToken cancellationToken)
    {
        var fromCode = request.FromCurrency.Trim().ToUpperInvariant();
        var toCode = request.ToCurrency.Trim().ToUpperInvariant();

        var rates = await exchangeRateApiIntegration.GetLatestRatesAsync(fromCode, cancellationToken);

        if (!rates.ConversionRates.TryGetValue(toCode, out var convertedRate))
        {
            return null;
        }

        var convertedAmount = decimal.Round(request.Amount * convertedRate, 6);

        return new ConversionResponse(
            fromCode,
            toCode,
            request.Amount,
            convertedAmount,
            decimal.Round(convertedRate, 6),
            DateTimeOffset.UtcNow);
    }
}
