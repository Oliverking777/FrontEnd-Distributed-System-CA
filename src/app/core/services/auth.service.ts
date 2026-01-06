// src/app/core/services/auth.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { Router } from '@angular/router';
import {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  RefreshTokenRequest,
  RefreshTokenResponse,
  PasswordResetRequest,
  PasswordChangeRequest,
  UserInfo
} from '../models/auth.model';
import { TokenService } from './token.service';
import { getApiUrl, AUTH_ENDPOINTS } from '../constants/api.constants';

/**
 * Authentication service
 * Handles user authentication, registration, and session management
 */
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<UserInfo | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    private http: HttpClient,
    private tokenService: TokenService,
    private router: Router
  ) {
    // Initialize current user from storage
    const userInfo = this.tokenService.getUserInfo();
    if (userInfo) {
      this.currentUserSubject.next(userInfo);
    }
  }

  /**
   * Get current user value
   */
  get currentUserValue(): UserInfo | null {
    return this.currentUserSubject.value;
  }

  /**
   * Register new user
   */
  register(request: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      getApiUrl(AUTH_ENDPOINTS.REGISTER),
      request
    ).pipe(
      tap(response => this.handleAuthResponse(response))
    );
  }

  /**
   * Login user
   */
  login(request: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      getApiUrl(AUTH_ENDPOINTS.LOGIN),
      request
    ).pipe(
      tap(response => this.handleAuthResponse(response))
    );
  }

  /**
   * Refresh access token
   */
  refreshToken(): Observable<RefreshTokenResponse> {
    const refreshToken = this.tokenService.getRefreshToken();
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    const request: RefreshTokenRequest = { refreshToken };
    return this.http.post<RefreshTokenResponse>(
      getApiUrl(AUTH_ENDPOINTS.REFRESH_TOKEN),
      request
    ).pipe(
      tap(response => {
        this.tokenService.saveAccessToken(response.accessToken);
        this.tokenService.saveRefreshToken(response.refreshToken);
      })
    );
  }

  /**
   * Logout user
   */
  logout(): void {
    // Call backend logout endpoint (optional)
    const refreshToken = this.tokenService.getRefreshToken();
    if (refreshToken) {
      this.http.post(
        getApiUrl(AUTH_ENDPOINTS.LOGOUT),
        { refreshToken }
      ).subscribe();
    }

    // Clear local storage
    this.tokenService.clearAll();
    this.currentUserSubject.next(null);

    // Navigate to login
    this.router.navigate(['/auth/login']);
  }

  /**
   * Request password reset
   */
  forgotPassword(request: PasswordResetRequest): Observable<string> {
    return this.http.post<string>(
      getApiUrl(AUTH_ENDPOINTS.FORGOT_PASSWORD),
      request
    );
  }

  /**
   * Change password
   */
  changePassword(request: PasswordChangeRequest): Observable<string> {
    return this.http.post<string>(
      getApiUrl(AUTH_ENDPOINTS.CHANGE_PASSWORD),
      request
    );
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return this.tokenService.isAuthenticated();
  }

  /**
   * Check if user is admin
   */
  isAdmin(): boolean {
    return this.tokenService.isAdmin();
  }

  /**
   * Get user role
   */
  getUserRole(): string | null {
    return this.tokenService.getUserRole();
  }

  /**
   * Handle authentication response
   */
  private handleAuthResponse(response: AuthResponse): void {
    // Save tokens
    this.tokenService.saveAccessToken(response.accessToken);
    this.tokenService.saveRefreshToken(response.refreshToken);

    // Save user info
    this.tokenService.saveUserInfo(response.user);

    // Update current user subject
    this.currentUserSubject.next(response.user);
  }

  /**
   * Handle authentication error
   */
  handleAuthError(): void {
    this.tokenService.clearAll();
    this.currentUserSubject.next(null);
    this.router.navigate(['/auth/login']);
  }
}
