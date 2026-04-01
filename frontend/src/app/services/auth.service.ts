import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { LoginRequest, RegisterRequest, AuthResponse } from '../models/auth.models';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private base = environment.apiBase + '/auth';

  constructor(private http: HttpClient) {}

  // 🔑 Login → token kaydet
  login(body: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.base}/login`, body).pipe(
      tap(res => {
        if (res.token) {
          localStorage.setItem('token', res.token);
        }
      })
    );
  }

  // 📝 Register → yeni kullanıcı oluştur
  register(body: RegisterRequest): Observable<{ id: number; username: string }> {
    return this.http.post<{ id: number; username: string }>(`${this.base}/register`, body);
  }

  // 🚪 Logout → token sil
  logout(): void {
    localStorage.removeItem('token');
  }

  // ✅ Kullanıcı giriş yapmış mı kontrol et
  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }
}
