import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrls: ['./register.css'] // ✅ styleUrl değil styleUrls
})
export class Register {
  username = '';
  password = '';
  loading = false;
  error = '';
  success = '';

  constructor(private auth: AuthService, private router: Router) {}

  submit() {
    this.error = '';
    this.success = '';
    if (!this.username || !this.password) {
      this.error = 'Kullanıcı adı ve şifre zorunludur.';
      return;
    }
    this.loading = true;
    this.auth.register({ username: this.username, password: this.password }) // ✅ email kaldırıldı
      .subscribe({
        next: () => {
          this.success = 'Kayıt başarılı. Giriş sayfasına yönlendiriliyorsunuz...';
          setTimeout(() => this.router.navigate(['/login']), 800);
        },
        error: (err) => {
          this.error = err?.error?.message ?? 'Kayıt sırasında bir hata oluştu.';
          this.loading = false;
        }
      });
  }
}
