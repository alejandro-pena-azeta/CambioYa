using ApiService.Interfaces.Services;
using ApiService.Models.Requests;
using ApiService.Models.Responses;
using Microsoft.AspNetCore.Mvc;

namespace ApiService.Controllers;

[ApiController]
[Route("api/quotes")]
public sealed class QuotesController(IQuoteService quoteService) : ControllerBase
{
    [HttpPost]
    [ProducesResponseType(typeof(SavedQuoteResponse), StatusCodes.Status201Created)]
    [ProducesResponseType(typeof(ProblemDetails), StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<SavedQuoteResponse>> SaveAsync(
        SaveQuoteRequest request,
        CancellationToken cancellationToken)
    {
        var quote = await quoteService.SaveAsync(request, cancellationToken);

        return Created("/api/quotes/latest?limit=10", quote);
    }

    [HttpGet("latest")]
    [ProducesResponseType(typeof(IReadOnlyList<SavedQuoteResponse>), StatusCodes.Status200OK)]
    public async Task<ActionResult<IReadOnlyList<SavedQuoteResponse>>> GetLatestAsync(
        [FromQuery] int limit = 10,
        CancellationToken cancellationToken = default)
    {
        var quotes = await quoteService.GetLatestAsync(limit, cancellationToken);

        return Ok(quotes);
    }
}
