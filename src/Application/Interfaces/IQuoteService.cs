using System.Threading.Tasks;
using Application.Models;

namespace Application.Interfaces
{
    public interface IQuoteService
    {
        Task<QuoteModel> GetRandomQuoteAsync();
    }
}
