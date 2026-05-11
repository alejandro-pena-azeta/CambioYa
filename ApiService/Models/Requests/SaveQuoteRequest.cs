using System.ComponentModel.DataAnnotations;

namespace ApiService.Models.Requests;

public sealed class SaveQuoteRequest
{
    [Required]
    [StringLength(3, MinimumLength = 3)]
    public string FromCurrency { get; init; } = string.Empty;

    [Required]
    [StringLength(3, MinimumLength = 3)]
    public string ToCurrency { get; init; } = string.Empty;

    [Range(0.01, double.MaxValue)]
    public decimal Amount { get; init; }

    [Range(0.000001, double.MaxValue)]
    public decimal ConvertedAmount { get; init; }

    [Range(0.000001, double.MaxValue)]
    public decimal Rate { get; init; }

    public DateTimeOffset CalculatedAt { get; init; }

    [StringLength(120)]
    public string? CustomerName { get; init; }
}
