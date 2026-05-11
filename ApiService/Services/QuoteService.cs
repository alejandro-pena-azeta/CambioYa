using ApiService.Interfaces.Repositories;
using ApiService.Interfaces.Services;
using ApiService.Models.Entities;
using ApiService.Models.Mappers;
using ApiService.Models.Requests;
using ApiService.Models.Responses;

namespace ApiService.Services;

public sealed class QuoteService(IQuoteRepository quoteRepository) : IQuoteService
{
    private const int MaxLatestLimit = 50;

    public async Task<SavedQuoteResponse> SaveAsync(
        SaveQuoteRequest request,
        CancellationToken cancellationToken)
    {
        var quote = new Quote
        {
            Id = Guid.NewGuid(),
            FromCurrency = request.FromCurrency.Trim().ToUpperInvariant(),
            ToCurrency = request.ToCurrency.Trim().ToUpperInvariant(),
            Amount = request.Amount,
            ConvertedAmount = request.ConvertedAmount,
            Rate = request.Rate,
            CalculatedAt = request.CalculatedAt == default ? DateTimeOffset.UtcNow : request.CalculatedAt,
            CustomerName = string.IsNullOrWhiteSpace(request.CustomerName)
                ? null
                : request.CustomerName.Trim(),
            CreatedAt = DateTimeOffset.UtcNow,
        };

        var savedQuote = await quoteRepository.AddAsync(quote, cancellationToken);

        return savedQuote.ToResponse();
    }

    public async Task<IReadOnlyList<SavedQuoteResponse>> GetLatestAsync(
        int limit,
        CancellationToken cancellationToken)
    {
        var safeLimit = Math.Clamp(limit, 1, MaxLatestLimit);
        var quotes = await quoteRepository.GetLatestAsync(safeLimit, cancellationToken);

        return quotes.Select(quote => quote.ToResponse()).ToList();
    }
}
