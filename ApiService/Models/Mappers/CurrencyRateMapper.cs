using ApiService.Models.Entities;
using ApiService.Models.Responses;

namespace ApiService.Models.Mappers;

public static class CurrencyRateMapper
{
    public static CurrencyRateResponse ToResponse(this CurrencyRate rate)
    {
        return new CurrencyRateResponse(
            rate.Id.ToString(),
            rate.CurrencyCode,
            rate.CurrencyName,
            rate.BuyRate,
            rate.SellRate,
            rate.UpdatedAt);
    }
}
