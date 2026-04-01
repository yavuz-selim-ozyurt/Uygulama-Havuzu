using System.Net.Http;
using System.Text.Json;
using System.Threading.Tasks;
using Application.Interfaces;
using Application.Models;

namespace Infrastructure.Services
{
    public class QuoteService : IQuoteService
    {
        private readonly HttpClient _httpClient;

        public QuoteService(HttpClient httpClient)
        {
            _httpClient = httpClient;
        }

        public async Task<QuoteModel> GetRandomQuoteAsync()
        {
            var response = await _httpClient.GetAsync("https://api.quotable.io/random");
            response.EnsureSuccessStatusCode();

            var json = await response.Content.ReadAsStringAsync();

            using var doc = JsonDocument.Parse(json);
            var content = doc.RootElement.GetProperty("content").GetString() ?? "";
            var author = doc.RootElement.GetProperty("author").GetString() ?? "";

            var twitterUrl = $"https://twitter.com/intent/tweet?hashtags=Yazılım&text={Uri.EscapeDataString(content + " - " + author)}";

            return new QuoteModel(content, author, twitterUrl);
        }
    }
}
