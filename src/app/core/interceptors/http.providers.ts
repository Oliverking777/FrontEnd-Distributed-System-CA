// src/app/core/interceptors/http.providers.ts

import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { Provider } from '@angular/core';
import { JwtInterceptor } from './jwt.interceptor';
import { ErrorInterceptor } from './error.interceptor';
import { LoadingInterceptor } from './loading.interceptor';

/**
 * HTTP Interceptor Providers
 * Registers all HTTP interceptors in the correct order
 *
 * Order matters:
 * 1. JWT Interceptor - Adds token to requests
 * 2. Loading Interceptor - Shows/hides loading indicator
 * 3. Error Interceptor - Handles errors (must be last to catch all errors)
 */
export const httpInterceptorProviders: Provider[] = [
  {
    provide: HTTP_INTERCEPTORS,
    useClass: JwtInterceptor,
    multi: true
  },
  {
    provide: HTTP_INTERCEPTORS,
    useClass: LoadingInterceptor,
    multi: true
  },
  {
    provide: HTTP_INTERCEPTORS,
    useClass: ErrorInterceptor,
    multi: true
  }
];
