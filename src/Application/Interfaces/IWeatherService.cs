using System;
using System.Threading.Tasks;

namespace Application.Interfaces
{
    public interface IWeatherService
    {
        Task<WeatherResult?> GetWeatherAsync(string city);
    }

    // ✅ Frontend'e dönecek sade model
    public class WeatherResult
    {
        public string City { get; set; } = "";
        public double Temp { get; set; }
        public string Description { get; set; } = "";
        public string Icon { get; set; } = "01d"; // default: güneşli

        // 🖼️ IconUrl sadece okunur → Icon'a göre hesaplanıyor
        public string IconUrl => $"https://openweathermap.org/img/wn/{Icon}@2x.png";

        public DateTime Sunrise { get; set; }
        public DateTime Sunset { get; set; }
    }
}
