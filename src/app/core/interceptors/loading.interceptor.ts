import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpResponse
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap, finalize } from 'rxjs/operators';
import { LoadingService } from '../services/loading.service';

/**
 * Loading Interceptor
 * Shows/hides loading spinner for HTTP requests
 */
@Injectable()
export class LoadingInterceptor implements HttpInterceptor {

  private totalRequests = 0;

  constructor(private loadingService: LoadingService) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {

    // Skip loading indicator for certain requests
    if (this.shouldSkipLoading(request)) {
      return next.handle(request);
    }

    // Increment request count and show loading
    this.totalRequests++;
    this.loadingService.show();

    return next.handle(request).pipe(
      tap({
        next: (event: HttpEvent<any>) => {
          // Optional: Handle specific events if needed
          if (event instanceof HttpResponse) {
            // console.log('Response received:', event.status);
          }
        },
        error: (error) => {
          // Error handling is done in ErrorInterceptor
          console.error('Request error:', error);
        }
      }),
      finalize(() => {
        // Decrement request count and hide loading if no more requests
        this.totalRequests--;
        if (this.totalRequests === 0) {
          this.loadingService.hide();
        }
      })
    );
  }

  /**
   * Determine if loading indicator should be skipped for this request
   */
  private shouldSkipLoading(request: HttpRequest<unknown>): boolean {
    // Skip loading for these endpoints
    const skipLoadingEndpoints = [
      '/api/auth/refresh-token',
      '/api/nodes/heartbeat',
      '/actuator/health'
    ];

    // Skip loading for polling or frequent requests
    const skipLoadingMethods = ['OPTIONS'];

    // Check if URL matches skip patterns
    const shouldSkipUrl = skipLoadingEndpoints.some(endpoint =>
      request.url.includes(endpoint)
    );

    // Check if method matches skip patterns
    const shouldSkipMethod = skipLoadingMethods.includes(request.method);

    // Check if request has custom header to skip loading
    const hasSkipHeader = request.headers.has('X-Skip-Loading');

    return shouldSkipUrl || shouldSkipMethod || hasSkipHeader;
  }
}
