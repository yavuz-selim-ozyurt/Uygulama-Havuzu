import { Component, OnDestroy, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherModel } from '../models/weather.model';

@Component({
  selector: 'app-weather',
  standalone: true,
  templateUrl: './weather.html',
  styleUrls: ['./weather.css'],
  imports: [CommonModule, FormsModule, HttpClientModule]
})
export class Weather implements OnInit, OnDestroy {
  apiUrl = 'https://localhost:58445/api/weather';
  searchCity: string = '';
  searchedWeather: WeatherModel | null = null;

  // Sabit şehirler
  cities = ['Istanbul', 'Ankara', 'Izmir', 'Antalya'];
  citiesWeather: WeatherModel[] = [];

  private rotationInterval: any;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    // Başlangıçta tüm sabit şehirleri yükle
    this.cities.forEach(c => this.loadCityWeather(c));

    // 5 saniyede bir shuffle yap
    this.rotationInterval = setInterval(() => {
      if (this.citiesWeather.length > 1) {
        this.shuffleCities();
      }
    }, 5000);
  }

  ngOnDestroy(): void {
    if (this.rotationInterval) clearInterval(this.rotationInterval);
  }

  // 🔍 Kullanıcı araması
  search(): void {
    const city = this.searchCity?.trim();
    if (!city) return;

    const url = `${this.apiUrl}/${encodeURIComponent(city)}`;
    this.http.get<any>(url).subscribe({
      next: (data) => {
        this.searchedWeather = this.normalizeResponse(data);
      },
      error: (err) => {
        console.error('Arama hatası', err);
        this.searchedWeather = null;
      }
    });
  }

  // Bir şehir için veri getir
  private loadCityWeather(city: string): void {
    const url = `${this.apiUrl}/${encodeURIComponent(city)}`;
    this.http.get<any>(url).subscribe({
      next: (data) => {
        const w = this.normalizeResponse(data);
        if (!w) return;
        const idx = this.citiesWeather.findIndex(x => x.city.toLowerCase() === w.city.toLowerCase());
        if (idx >= 0) this.citiesWeather[idx] = w;
        else this.citiesWeather.push(w);
      },
      error: (err) => console.error(`${city} yüklenemedi`, err)
    });
  }

  // Şehirleri karıştır
  private shuffleCities(): void {
    this.citiesWeather = [...this.citiesWeather].sort(() => Math.random() - 0.5);
  }

  // Backend response normalize
  private normalizeResponse(data: any): WeatherModel | null {
    if (!data) return null;

    if (data.city && data.temp !== undefined) {
      return {
        city: data.city,
        temp: Number(data.temp ?? 0),
        description: data.description ?? '',
        iconUrl: data.iconUrl ?? (data.icon ? `https://openweathermap.org/img/wn/${data.icon}@2x.png` : ''),
        sunrise: data.sunrise ?? ''
      };
    }

    if (data.weather && data.main) {
      return {
        city: data.name ?? '',
        temp: Number(data.main.temp ?? 0),
        description: data.weather?.[0]?.description ?? '',
        iconUrl: data.weather?.[0]?.icon ? `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png` : '',
        sunrise: data.sys?.sunrise ? new Date(data.sys.sunrise * 1000).toISOString() : ''
      };
    }

    return null;
  }
}
