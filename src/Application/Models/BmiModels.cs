namespace Application.Models;

public record BmiInput(double BoyMetre, double Kilo);

public record BmiResult(double Bmi, string Kategori);

