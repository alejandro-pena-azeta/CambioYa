using ApiService.Interfaces.Services;
using ApiService.Models.Responses;
using Microsoft.AspNetCore.Mvc;

namespace ApiService.Controllers;

[ApiController]
[Route("api/currency-rates")]
public sealed class CurrencyRatesController(ICurrencyRateService currencyRateService) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType(typeof(ExchangeRateApiResponse), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status422UnprocessableEntity)]
    public async Task<ActionResult<ExchangeRateApiResponse>> GetAsync(
        CancellationToken cancellationToken,
        [FromQuery] string baseCurrency = "PYG")
    {
        try
        {
            var rates = await currencyRateService.GetRatesAsync(baseCurrency, cancellationToken);

            if (!string.Equals(rates.Result, "success", StringComparison.OrdinalIgnoreCase))
            {
                return UnprocessableEntity(new ProblemDetails
                {
                    Title = "No se pudieron obtener las cotizaciones",
                    Detail = rates.ErrorType switch
                    {
                        "unsupported-code" => "La moneda solicitada no esta disponible en el proveedor externo.",
                        "invalid-key" => "La configuracion de ExchangeRate API es invalida.",
                        "inactive-account" => "La cuenta de ExchangeRate API no esta activa.",
                        "quota-reached" => "Se alcanzo la cuota del proveedor externo.",
                        _ => "El proveedor externo no devolvio un resultado valido.",
                    },
                    Status = StatusCodes.Status422UnprocessableEntity,
                });
            }

            return Ok(rates);
        }
        catch (InvalidOperationException)
        {
            return UnprocessableEntity(new ProblemDetails
            {
                Title = "Moneda base no valida",
                Detail = "La moneda base solicitada no esta disponible en el catalogo local.",
                Status = StatusCodes.Status422UnprocessableEntity,
            });
        }
    }
}
