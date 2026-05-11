using ApiService.Interfaces.Services;
using ApiService.Models.Responses;
using ApiService.Utilities;

namespace ApiService.Services;

public sealed class CurrencyOptionService : ICurrencyOptionService
{
    public Task<IReadOnlyList<CurrencyOptionResponse>> GetOptionsAsync(CancellationToken cancellationToken)
    {
        var options = CurrencyCatalog.SupportedCurrencies.Values
            .OrderBy(currency => currency.Code)
            .Select(currency => new CurrencyOptionResponse(currency.Code, currency.Name))
            .ToList();

        return Task.FromResult<IReadOnlyList<CurrencyOptionResponse>>(options);
    }
}
