using ApiService.Models.Requests;
using ApiService.Models.Responses;

namespace ApiService.Interfaces.Services;

public interface IQuoteService
{
    Task<SavedQuoteResponse> SaveAsync(SaveQuoteRequest request, CancellationToken cancellationToken);
    Task<IReadOnlyList<SavedQuoteResponse>> GetLatestAsync(int limit, CancellationToken cancellationToken);
}
