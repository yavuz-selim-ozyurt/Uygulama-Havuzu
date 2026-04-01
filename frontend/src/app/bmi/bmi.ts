import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-bmi',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './bmi.html',
  styleUrls: ['./bmi.css']
})
export class Bmi {
  // inputlar (cm ve kg)
  heightCm: number | null = null;
  weightKg: number | null = null;

  // sonuç gösterimi
  bmiValue: number | null = null;
  category: string = '';
  message: string = '';

  // hesapla - sayfa yenilenmeden çalışır
  calculate(event?: Event) {
    event?.preventDefault(); // form submit ise sayfa yenilenmesini engelle

    // validation
    if (!this.heightCm || !this.weightKg || this.heightCm <= 0 || this.weightKg <= 0) {
      this.message = 'Lütfen geçerli boy (cm) ve kilo (kg) girin.';
      this.bmiValue = null;
      this.category = '';
      return;
    }

    const heightMeters = this.heightCm / 100;
    const bmi = this.weightKg / (heightMeters * heightMeters);
    this.bmiValue = parseFloat(bmi.toFixed(2));
    this.category = this.getCategory(this.bmiValue);
    this.message = ''; // temizle
  }

  // kategori belirleme (dokümana uygun)
  private getCategory(bmi: number): string {
    if (bmi < 18.5) return 'Zayıf';
    if (bmi < 25) return 'Normal';
    if (bmi < 30) return 'Fazla Kilolu';
    return 'Obez';
  }

  // input temizle
  reset() {
    this.heightCm = null;
    this.weightKg = null;
    this.bmiValue = null;
    this.category = '';
    this.message = '';
  }
}
