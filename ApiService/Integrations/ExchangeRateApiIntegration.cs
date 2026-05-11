using System.Net.Http.Json;
using ApiService.Interfaces.Integrations;
using ApiService.Models.Options;
using ApiService.Models.Responses;
using Microsoft.Extensions.Options;

namespace ApiService.Integrations;

public sealed class ExchangeRateApiIntegration(
    HttpClient httpClient,
    IOptions<ExchangeRateApiOptions> options)
    : IExchangeRateApiIntegration
{
    public async Task<ExchangeRateApiResponse> GetLatestRatesAsync(
        string baseCurrency,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(options.Value.ApiKey))
        {
            throw new InvalidOperationException("ExchangeRateApi:ApiKey is not configured.");
        }

        var normalizedBaseCurrency = baseCurrency.Trim().ToUpperInvariant();
        var requestUri = $"{options.Value.ApiKey}/latest/{normalizedBaseCurrency}";
        var response = await httpClient.GetAsync(requestUri, cancellationToken);

        response.EnsureSuccessStatusCode();

        var payload = await response.Content.ReadFromJsonAsync<ExchangeRateApiResponse>(
            cancellationToken: cancellationToken);

        if (payload is null)
        {
            throw new InvalidOperationException("ExchangeRate API returned an empty payload.");
        }

        return payload;
    }
}
