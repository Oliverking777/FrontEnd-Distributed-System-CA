import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import {
  provideHttpClient,
  withInterceptorsFromDi,
  withFetch,
  HTTP_INTERCEPTORS
} from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { routes } from './app.routes';
import { JwtInterceptor } from './core/interceptors/jwt.interceptor';
import { ErrorInterceptor } from './core/interceptors/error.interceptor';

/**
 * Application Configuration
 * Configures Angular providers for the entire application
 */
export const appConfig: ApplicationConfig = {
  providers: [
    // Zone.js optimization
    provideZoneChangeDetection({ eventCoalescing: true }),

    // Router with input binding
    provideRouter(routes, withComponentInputBinding()),

    // HTTP Client with interceptors and fetch API
    provideHttpClient(
      withInterceptorsFromDi(),
      withFetch()
    ),

    // Material Animations
    provideAnimations(),

    // ⭐ Register HTTP Interceptors (THIS WAS MISSING!)
    {
      provide: HTTP_INTERCEPTORS,
      useClass: JwtInterceptor,
      multi: true
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: ErrorInterceptor,
      multi: true
    }
  ]
};
