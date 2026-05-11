using ApiService.Interfaces.Services;
using ApiService.Models.Requests;
using ApiService.Models.Responses;
using Microsoft.AspNetCore.Mvc;

namespace ApiService.Controllers;

[ApiController]
[Route("api/currency-conversions")]
public sealed class CurrencyConversionsController(ICurrencyConversionService conversionService) : ControllerBase
{
    [HttpPost]
    [ProducesResponseType(typeof(ConversionResponse), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status422UnprocessableEntity)]
    public async Task<ActionResult<ConversionResponse>> ConvertAsync(
        ConversionRequest request,
        CancellationToken cancellationToken)
    {
        if (string.Equals(request.FromCurrency, request.ToCurrency, StringComparison.OrdinalIgnoreCase))
        {
            return ValidationProblem("Las monedas de origen y destino deben ser diferentes.");
        }

        var conversion = await conversionService.ConvertAsync(request, cancellationToken);

        if (conversion is null)
        {
            return UnprocessableEntity(new ProblemDetails
            {
                Title = "Moneda no soportada",
                Detail = "Una de las monedas solicitadas no esta disponible para conversion.",
                Status = StatusCodes.Status422UnprocessableEntity,
            });
        }

        return Ok(conversion);
    }
}
