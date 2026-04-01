// src/app/app.config.ts
import {
  ApplicationConfig,
  provideZoneChangeDetection,
  importProvidersFrom
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { routes } from './app.routes';
import { authInterceptor } from './interceptors/auth.interceptor';

// ✅ Uygulamanın ana config dosyası
export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),   // Zone.js optimizasyonu
    provideRouter(routes),                                  // Routing
    provideHttpClient(withInterceptors([authInterceptor])), // HTTP + JWT interceptor
    importProvidersFrom(FormsModule)                        // ✅ ngModel için doğru kullanım
  ]
};

