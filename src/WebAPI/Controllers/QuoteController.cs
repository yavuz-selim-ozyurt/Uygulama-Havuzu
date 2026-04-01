using Microsoft.AspNetCore.Mvc;
using Application.Interfaces;
using Application.Models;

namespace WebAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class QuoteController : ControllerBase
    {
        private readonly IQuoteService _quoteService;

        public QuoteController(IQuoteService quoteService)
        {
            _quoteService = quoteService;
        }

        /// <summary>
        /// Rastgele bir özlü söz döner (yazar + twitter paylaşım linki ile).
        /// </summary>
        [HttpGet("random")]
        public async Task<ActionResult<QuoteModel>> GetRandomQuote()
        {
            var quote = await _quoteService.GetRandomQuoteAsync();
            return Ok(quote);
        }
    }
}
