using ApiService.Interfaces.Services;
using ApiService.Models.Responses;
using Microsoft.AspNetCore.Mvc;

namespace ApiService.Controllers;

[ApiController]
[Route("api/currency-options")]
public sealed class CurrencyOptionsController(ICurrencyOptionService currencyOptionService) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType(typeof(IReadOnlyList<CurrencyOptionResponse>), StatusCodes.Status200OK)]
    public async Task<ActionResult<IReadOnlyList<CurrencyOptionResponse>>> GetAsync(
        CancellationToken cancellationToken)
    {
        var options = await currencyOptionService.GetOptionsAsync(cancellationToken);

        return Ok(options);
    }
}
