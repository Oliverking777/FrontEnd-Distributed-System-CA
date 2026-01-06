import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { TokenService } from '../services/token.service';
import { TOKEN_PREFIX } from '../constants/api.constants';

/**
 * JWT Interceptor
 * Adds JWT token to outgoing HTTP requests
 */
@Injectable()
export class JwtInterceptor implements HttpInterceptor {

  constructor(private tokenService: TokenService) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {

    // Get access token
    const token = this.tokenService.getAccessToken();

    // Skip token injection for public endpoints
    const isPublicEndpoint = this.isPublicEndpoint(request.url);

    // Add Authorization header if token exists and not a public endpoint
    if (token && !isPublicEndpoint) {
      request = request.clone({
        setHeaders: {
          Authorization: `${TOKEN_PREFIX}${token}`
        }
      });
    }

    return next.handle(request);
  }

  /**
   * Check if endpoint is public (doesn't require authentication)
   */
  private isPublicEndpoint(url: string): boolean {
    const publicEndpoints = [
      '/api/auth/login',
      '/api/auth/register',
      '/api/auth/forgot-password',
      '/api/auth/refresh-token'
    ];

    return publicEndpoints.some(endpoint => url.includes(endpoint));
  }
}
