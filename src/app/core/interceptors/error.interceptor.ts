import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';
import { NotificationService } from '../services/notification.service';
import { Router } from '@angular/router';
import { ErrorResponse } from '../models/common.mode';

/**
 * Error Interceptor
 * Handles HTTP errors globally
 */
@Injectable()
export class ErrorInterceptor implements HttpInterceptor {

  private isRefreshing = false;

  constructor(
    private authService: AuthService,
    private notificationService: NotificationService,
    private router: Router
  ) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        return this.handleError(error, request, next);
      })
    );
  }

  /**
   * Handle HTTP errors
   */
  private handleError(
    error: HttpErrorResponse,
    request: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {

    // Client-side or network error
    if (error.error instanceof ErrorEvent) {
      console.error('Client-side error:', error.error.message);
      this.notificationService.error('Network error. Please check your connection.');
      return throwError(() => error);
    }

    // Server-side error
    const errorResponse: ErrorResponse = error.error;

    switch (error.status) {
      case 400: // Bad Request
        this.handle400Error(errorResponse);
        break;

      case 401: // Unauthorized
        return this.handle401Error(request, next);

      case 403: // Forbidden
        this.handle403Error(errorResponse);
        break;

      case 404: // Not Found
        this.handle404Error(errorResponse);
        break;

      case 409: // Conflict
        this.handle409Error(errorResponse);
        break;

      case 413: // Payload Too Large
        this.handle413Error();
        break;

      case 500: // Internal Server Error
        this.handle500Error(errorResponse);
        break;

      case 503: // Service Unavailable
        this.handle503Error();
        break;

      default:
        this.handleUnknownError(error);
    }

    return throwError(() => error);
  }

  /**
   * Handle 400 Bad Request
   */
  private handle400Error(errorResponse: ErrorResponse): void {
    if (errorResponse?.validationErrors && errorResponse.validationErrors.length > 0) {
      // Show first validation error
      const firstError = errorResponse.validationErrors[0];
      this.notificationService.error(firstError.message);
    } else {
      this.notificationService.error(errorResponse?.message || 'Invalid request');
    }
  }

  /**
   * Handle 401 Unauthorized - Try to refresh token
   */
  private handle401Error(
    request: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {

    // Don't try to refresh token if already refreshing or if it's a public endpoint
    if (this.isRefreshing || this.isPublicEndpoint(request.url)) {
      this.authService.handleAuthError();
      this.notificationService.error('Session expired. Please login again.');
      return throwError(() => new Error('Unauthorized'));
    }

    this.isRefreshing = true;

    // Try to refresh token
    return this.authService.refreshToken().pipe(
      switchMap(() => {
        this.isRefreshing = false;
        // Retry the failed request with new token
        return next.handle(request);
      }),
      catchError((error) => {
        this.isRefreshing = false;
        this.authService.handleAuthError();
        this.notificationService.error('Session expired. Please login again.');
        return throwError(() => error);
      })
    );
  }

  /**
   * Handle 403 Forbidden
   */
  private handle403Error(errorResponse: ErrorResponse): void {
    this.notificationService.error(
      errorResponse?.message || 'Access denied. You do not have permission to access this resource.'
    );
  }

  /**
   * Handle 404 Not Found
   */
  private handle404Error(errorResponse: ErrorResponse): void {
    this.notificationService.error(
      errorResponse?.message || 'Resource not found.'
    );
  }

  /**
   * Handle 409 Conflict
   */
  private handle409Error(errorResponse: ErrorResponse): void {
    this.notificationService.error(
      errorResponse?.message || 'Resource already exists.'
    );
  }

  /**
   * Handle 413 Payload Too Large
   */
  private handle413Error(): void {
    this.notificationService.error('File size exceeds maximum allowed size (100MB).');
  }

  /**
   * Handle 500 Internal Server Error
   */
  private handle500Error(errorResponse: ErrorResponse): void {
    console.error('Server error:', errorResponse);
    this.notificationService.error(
      'An unexpected error occurred. Please try again later.'
    );
  }

  /**
   * Handle 503 Service Unavailable
   */
  private handle503Error(): void {
    this.notificationService.error(
      'Service temporarily unavailable. Please try again later.'
    );
  }

  /**
   * Handle unknown errors
   */
  private handleUnknownError(error: HttpErrorResponse): void {
    console.error('Unknown error:', error);
    this.notificationService.error(
      `Error ${error.status}: ${error.statusText || 'Unknown error occurred'}`
    );
  }

  /**
   * Check if endpoint is public
   */
  private isPublicEndpoint(url: string): boolean {
    const publicEndpoints = [
      '/api/auth/login',
      '/api/auth/register',
      '/api/auth/forgot-password'
    ];

    return publicEndpoints.some(endpoint => url.includes(endpoint));
  }
}
