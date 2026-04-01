using Application.Interfaces;
using Application.Models;

namespace Infrastructure.Services
{
    public class BmiService : IBmiService
    {
        public BmiResult CalculateBmi(BmiInput input)
        {
            if (input.BoyMetre <= 0)
                return new BmiResult(0, "Geçersiz boy değeri");

            var bmi = Math.Round(input.Kilo / (input.BoyMetre * input.BoyMetre), 2);

            var kategori = bmi switch
            {
                < 18.5 => "Zayıf",
                < 24.9 => "Normal",
                < 29.9 => "Fazla kilolu",
                _ => "Obez"
            };

            return new BmiResult(bmi, kategori);
        }
    }
}
