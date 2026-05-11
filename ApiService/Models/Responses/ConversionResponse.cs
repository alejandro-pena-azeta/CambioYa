namespace ApiService.Models.Responses;

public sealed record ConversionResponse(
    string FromCurrency,
    string ToCurrency,
    decimal Amount,
    decimal ConvertedAmount,
    decimal Rate,
    DateTimeOffset CalculatedAt);
