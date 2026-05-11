using System.Text.Json.Serialization;

namespace ApiService.Models.Responses;

public sealed class ExchangeRateApiResponse
{
    [JsonPropertyName("result")]
    public string Result { get; init; } = string.Empty;

    [JsonPropertyName("error-type")]
    public string? ErrorType { get; init; }

    [JsonPropertyName("documentation")]
    public string Documentation { get; init; } = string.Empty;

    [JsonPropertyName("terms_of_use")]
    public string TermsOfUse { get; init; } = string.Empty;

    [JsonPropertyName("time_last_update_unix")]
    public long TimeLastUpdateUnix { get; init; }

    [JsonPropertyName("time_last_update_utc")]
    public string TimeLastUpdateUtc { get; init; } = string.Empty;

    [JsonPropertyName("time_next_update_unix")]
    public long TimeNextUpdateUnix { get; init; }

    [JsonPropertyName("time_next_update_utc")]
    public string TimeNextUpdateUtc { get; init; } = string.Empty;

    [JsonPropertyName("base_code")]
    public string BaseCode { get; init; } = string.Empty;

    [JsonPropertyName("conversion_rates")]
    public IReadOnlyDictionary<string, decimal> ConversionRates { get; init; } =
        new Dictionary<string, decimal>();
}
