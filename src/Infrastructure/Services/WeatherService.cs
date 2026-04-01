using Application.Interfaces;
using Domain.Models.WeatherModels;
using Microsoft.Extensions.Configuration;
using System.Net.Http.Json;
using System.Text.Json;

namespace Infrastructure.Services
{
    public class WeatherService : IWeatherService
    {
        private readonly HttpClient _http;
        private readonly string _apiKey;
        private readonly string _baseUrl;

        public WeatherService(HttpClient http, IConfiguration config)
        {
            _http = http;
            _apiKey = config["WeatherApi:ApiKey"] ?? throw new ArgumentNullException("WeatherApi:ApiKey missing");
            _baseUrl = config["WeatherApi:BaseUrl"] ?? "https://api.openweathermap.org/data/2.5/weather";
        }

        public async Task<WeatherResult?> GetWeatherAsync(string city)
        {
            if (string.IsNullOrWhiteSpace(city)) return null;

            // 🌡 API çağrısı (metric + Türkçe açıklama)
            var url = $"{_baseUrl}?q={Uri.EscapeDataString(city)}&appid={_apiKey}&units=metric&lang=tr";

            var options = new JsonSerializerOptions { PropertyNameCaseInsensitive = true };

            var response = await _http.GetFromJsonAsync<WeatherResponse>(url, options);
            if (response == null) return null;

            var first = response.Weather.FirstOrDefault();
            var sunrise = DateTimeOffset.FromUnixTimeSeconds(response.Sys.Sunrise).ToLocalTime().DateTime;
            var sunset = DateTimeOffset.FromUnixTimeSeconds(response.Sys.Sunset).ToLocalTime().DateTime;

            return new WeatherResult
            {
                City = response.Name,
                Temp = Math.Round(response.Main.Temp, 2),
                Description = first?.Description ?? "Bilinmiyor",
                Icon = first?.Icon ?? "01d", // default güneşli
                Sunrise = sunrise,
                Sunset = sunset
            };
        }
    }
}

