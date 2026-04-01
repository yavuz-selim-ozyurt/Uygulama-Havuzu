// src/WebAPI/Controllers/WeatherController.cs
using Microsoft.AspNetCore.Mvc;
using Application.Interfaces;

namespace WebAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class WeatherController : ControllerBase
    {
        private readonly IWeatherService _weather;

        public WeatherController(IWeatherService weather) => _weather = weather;

        // GET /api/weather/{city}
        [HttpGet("{city}")]
        public async Task<IActionResult> Get([FromRoute] string city)
        {
            var result = await _weather.GetWeatherAsync(city);
            if (result == null) return NotFound(new { message = "Þehir bulunamadý veya API yanýtý boþ." });

            return Ok(new
            {
                city = result.City,
                temp = result.Temp,
                description = result.Description,
                icon = result.Icon,
                iconUrl = result.IconUrl,
                sunrise = result.Sunrise,
                sunset = result.Sunset
            });
        }
    }
}
