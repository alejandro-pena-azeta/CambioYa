namespace ApiService.Models.Responses;

public sealed record CurrencyRateResponse(
    string Id,
    string CurrencyCode,
    string CurrencyName,
    decimal BuyRate,
    decimal SellRate,
    DateTimeOffset UpdatedAt);
