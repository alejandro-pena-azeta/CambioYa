namespace ApiService.Models.Responses;

public sealed record SavedQuoteResponse(
    string Id,
    string FromCurrency,
    string ToCurrency,
    decimal Amount,
    decimal ConvertedAmount,
    decimal Rate,
    DateTimeOffset CalculatedAt,
    string? CustomerName,
    DateTimeOffset CreatedAt);
