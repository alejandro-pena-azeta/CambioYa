using ApiService.Models.Responses;

namespace ApiService.Interfaces.Services;

public interface ICurrencyOptionService
{
    Task<IReadOnlyList<CurrencyOptionResponse>> GetOptionsAsync(CancellationToken cancellationToken);
}
