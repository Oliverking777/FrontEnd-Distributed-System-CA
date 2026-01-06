// src/app/core/services/user.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  UserProfileResponse,
  UserUpdateRequest,
  StorageQuotaInfo,
  UserStatistics
} from '../models/user.model';
import { getApiUrl, USER_ENDPOINTS } from '../constants/api.constants';

/**
 * User service
 * Handles user profile and account operations
 */
@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http: HttpClient) {}

  /**
   * Get current user profile
   */
  getProfile(): Observable<UserProfileResponse> {
    return this.http.get<UserProfileResponse>(
      getApiUrl(USER_ENDPOINTS.ME)
    );
  }

  /**
   * Update user profile
   */
  updateProfile(request: UserUpdateRequest): Observable<UserProfileResponse> {
    return this.http.put<UserProfileResponse>(
      getApiUrl(USER_ENDPOINTS.UPDATE_PROFILE),
      request
    );
  }

  /**
   * Get storage quota
   */
  getStorageQuota(): Observable<StorageQuotaInfo> {
    return this.http.get<StorageQuotaInfo>(
      getApiUrl(USER_ENDPOINTS.QUOTA)
    );
  }

  /**
   * Get user statistics
   */
  getStatistics(): Observable<UserStatistics> {
    return this.http.get<UserStatistics>(
      getApiUrl(USER_ENDPOINTS.STATISTICS)
    );
  }

  /**
   * Deactivate account
   */
  deactivateAccount(): Observable<string> {
    return this.http.delete<string>(
      getApiUrl(USER_ENDPOINTS.DEACTIVATE)
    );
  }
}
