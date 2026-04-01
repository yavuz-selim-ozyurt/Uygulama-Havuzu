using Application.Interfaces;
using Application.Models;
using Infrastructure.Services;
using Xunit;

namespace Bmi.Tests;

public class BmiServiceTests
{
    [Theory]
    [InlineData(81, 1.80, 25.0)]   // kilo, boy, beklenen BMI
    [InlineData(55, 1.70, 19.03)]
    public void Calculate_Works(double kilo, double boy, double expected)
    {
        IBmiService svc = new BmiService();
        var input = new BmiInput(boy, kilo); // 👈 doğru nesne oluşturuldu
        var result = svc.CalculateBmi(input);

        Assert.Equal(expected, result.Bmi, 2); // 👈 result.Bmi ile karşılaştır
    }
}
