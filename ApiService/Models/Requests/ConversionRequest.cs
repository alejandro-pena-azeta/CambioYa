using System.ComponentModel.DataAnnotations;

namespace ApiService.Models.Requests;

public sealed class ConversionRequest
{
    [Required]
    [StringLength(3, MinimumLength = 3)]
    public string FromCurrency { get; init; } = string.Empty;

    [Required]
    [StringLength(3, MinimumLength = 3)]
    public string ToCurrency { get; init; } = string.Empty;

    [Range(0.01, double.MaxValue)]
    public decimal Amount { get; init; }
}
