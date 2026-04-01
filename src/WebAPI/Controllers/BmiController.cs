using Microsoft.AspNetCore.Mvc;
using Application.Interfaces;
using Application.Models;

namespace WebAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BmiController : ControllerBase
    {
        private readonly IBmiService _bmiService;

        public BmiController(IBmiService bmiService)
        {
            _bmiService = bmiService;
        }

        [HttpPost("calculate")]
        public IActionResult Calculate([FromBody] BmiInput input)
        {
            var result = _bmiService.CalculateBmi(input);
            return Ok(result);
        }
    }
}
