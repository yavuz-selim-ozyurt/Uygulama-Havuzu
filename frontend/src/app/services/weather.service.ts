import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  private apiBase = environment.apiBase;

  constructor(private http: HttpClient) {}

  // backend endpoint: /api/weather/{city}
  getWeather(city: string) {
    return this.http.get<any>(`${this.apiBase}/weather/${encodeURIComponent(city)}`);
  }
}
