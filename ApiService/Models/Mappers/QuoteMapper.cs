using ApiService.Models.Entities;
using ApiService.Models.Responses;

namespace ApiService.Models.Mappers;

public static class QuoteMapper
{
    public static SavedQuoteResponse ToResponse(this Quote quote)
    {
        return new SavedQuoteResponse(
            quote.Id.ToString(),
            quote.FromCurrency,
            quote.ToCurrency,
            quote.Amount,
            quote.ConvertedAmount,
            quote.Rate,
            quote.CalculatedAt,
            quote.CustomerName,
            quote.CreatedAt);
    }
}
