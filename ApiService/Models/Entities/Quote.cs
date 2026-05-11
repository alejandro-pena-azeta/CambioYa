namespace ApiService.Models.Entities;

public sealed class Quote
{
    public Guid Id { get; set; }
    public string FromCurrency { get; set; } = string.Empty;
    public string ToCurrency { get; set; } = string.Empty;
    public decimal Amount { get; set; }
    public decimal ConvertedAmount { get; set; }
    public decimal Rate { get; set; }
    public DateTimeOffset CalculatedAt { get; set; }
    public string? CustomerName { get; set; }
    public DateTimeOffset CreatedAt { get; set; }
}
