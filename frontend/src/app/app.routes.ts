import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Register } from './register/register';
import { Home } from './home/home';
import { authGuard } from './auth-guard';

// (placeholder sayfalar için bu adımla beraber ekleyebilirsin)
import { Bmi } from './bmi/bmi';
import { Weather } from './weather/weather';
import { Quotes } from './quotes/quotes';
import { Todo } from './todo/todo';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: Login },
  { path: 'register', component: Register },

  { path: 'home', component: Home, canActivate: [authGuard] },

  // Uygulama sayfaları
  { path: 'bmi', component: Bmi, canActivate: [authGuard] },
  { path: 'weather', component: Weather, canActivate: [authGuard] },  // ✅ HAVA DURUMU EKLENDİ
  { path: 'quotes', component: Quotes, canActivate: [authGuard] },
  { path: 'todo', component: Todo, canActivate: [authGuard] },

  { path: '**', redirectTo: 'login' }
];
