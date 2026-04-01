using Domain.Entities;
using System.Threading.Tasks;

namespace Application.Interfaces
{
    public interface IAuthService
    {
        Task<User?> Register(string username, string password);
        Task<string?> Login(string username, string password);
    }
}
