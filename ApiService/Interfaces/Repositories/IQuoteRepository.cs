using ApiService.Models.Entities;

namespace ApiService.Interfaces.Repositories;

public interface IQuoteRepository
{
    Task<Quote> AddAsync(Quote quote, CancellationToken cancellationToken);
    Task<IReadOnlyList<Quote>> GetLatestAsync(int limit, CancellationToken cancellationToken);
}
