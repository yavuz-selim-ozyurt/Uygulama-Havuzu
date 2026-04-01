import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AppModel } from '../models/app.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']  // ✅ styleUrl → styleUrls
})
export class Home {
  constructor(private router: Router) {}

  apps: AppModel[] = [
    { title: 'Hava Durumu',    description: 'Şehirlere göre hava bilgisi',  route: '/weather', icon: '🌦️' },
    { title: 'Yapılacaklar',   description: 'Görevlerini takip et',         route: '/todo',    icon: '📝' },
    { title: 'BMI Hesaplama',  description: 'Boy ve kiloya göre VKİ hesapla', route: '/bmi',   icon: '📊' },
    { title: 'Özlü Sözler',    description: 'Rastgele özlü sözler',         route: '/quotes', icon: '💡' }
  ];

  goTo(path: string) {
    this.router.navigateByUrl(path);
  }
}
