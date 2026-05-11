using ApiService.DbContexts;
using ApiService.Interfaces.Repositories;
using ApiService.Models.Entities;
using Microsoft.EntityFrameworkCore;

namespace ApiService.Repositories;

public sealed class QuoteRepository(CambioYaDbContext dbContext) : IQuoteRepository
{
    public async Task<Quote> AddAsync(Quote quote, CancellationToken cancellationToken)
    {
        dbContext.Quotes.Add(quote);
        await dbContext.SaveChangesAsync(cancellationToken);

        return quote;
    }

    public async Task<IReadOnlyList<Quote>> GetLatestAsync(int limit, CancellationToken cancellationToken)
    {
        var quotes = await dbContext.Quotes
            .AsNoTracking()
            .ToListAsync(cancellationToken);

        return quotes
            .OrderByDescending(quote => quote.CreatedAt)
            .Take(limit)
            .ToList();
    }
}
