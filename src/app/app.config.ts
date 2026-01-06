import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { routes } from './app.routes';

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

    // HTTP Client with interceptors
    provideHttpClient(withInterceptorsFromDi()),

    // Material Animations
    provideAnimations()
  ]
};
