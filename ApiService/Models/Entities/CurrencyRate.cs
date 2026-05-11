namespace ApiService.Models.Entities;

public sealed class CurrencyRate
{
    public Guid Id { get; set; }
    public string CurrencyCode { get; set; } = string.Empty;
    public string CurrencyName { get; set; } = string.Empty;
    public decimal BuyRate { get; set; }
    public decimal SellRate { get; set; }
    public DateTimeOffset UpdatedAt { get; set; }
}
