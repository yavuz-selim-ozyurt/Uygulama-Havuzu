import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.css']   // ✅ styleUrl değil styleUrls olacak
})
export class Login {
  username = '';
  password = '';
  loading = false;
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  submit() {
    this.error = '';
    if (!this.username || !this.password) {
      this.error = 'Kullanıcı adı ve şifre zorunludur.';
      return;
    }
    this.loading = true;

    this.auth.login({ username: this.username, password: this.password })
      .subscribe({
        next: () => {
          this.loading = false;
          this.router.navigate(['/home']); // ✅ başarılı giriş sonrası yönlendirme
        },
        error: (err) => {
          this.error = err?.error?.message ?? 'Giriş başarısız.';
          this.loading = false;
        }
      });
  }
}
