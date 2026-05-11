using ApiService.Models.Requests;
using ApiService.Models.Responses;

namespace ApiService.Interfaces.Services;

public interface ICurrencyConversionService
{
    Task<ConversionResponse?> ConvertAsync(ConversionRequest request, CancellationToken cancellationToken);
}
