using Application.Models;

namespace Application.Interfaces
{
    public interface IBmiService
    {
        BmiResult CalculateBmi(BmiInput input);
    }
}
