// src/app/core/services/admin.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  SystemStatisticsResponse,
  DashboardSummaryResponse,
  SystemReportRequest,
  SystemReportResponse,
  UserStatistics,
  FileStatistics,
  StorageStatistics,
  NodeStatisticsData,
  TransferStatistics,
  SystemHealth,
  Alert
} from '../models/admin.model';
import {
  UserListItemResponse,
  UserDetailResponse,
  UserSearchRequest,
  UpdateQuotaRequest,
  UpdateUserStatusRequest
} from '../models/user.model';
import {
  FileListItemResponse,
  FileSearchRequest,
  BulkFileOperationRequest,
  BulkOperationResponse
} from '../models/file.model';
import { PageResponse } from '../models/common.mode';
import { getApiUrl, ADMIN_ENDPOINTS } from '../constants/api.constants';

/**
 * Admin service
 * Handles admin operations (users, files, statistics, reports)
 */
@Injectable({
  providedIn: 'root'
})
export class AdminService {

  constructor(private http: HttpClient) {}

  // ==================== Dashboard ====================

  /**
   * Get dashboard summary
   */
  getDashboardSummary(): Observable<DashboardSummaryResponse> {
    return this.http.get<DashboardSummaryResponse>(
      getApiUrl(ADMIN_ENDPOINTS.DASHBOARD)
    );
  }

  /**
   * Get system statistics
   */
  getSystemStatistics(): Observable<SystemStatisticsResponse> {
    return this.http.get<SystemStatisticsResponse>(
      getApiUrl(ADMIN_ENDPOINTS.STATISTICS)
    );
  }

  /**
   * Get system health
   */
  getSystemHealth(): Observable<SystemHealth> {
    return this.http.get<SystemHealth>(
      getApiUrl(ADMIN_ENDPOINTS.HEALTH)
    );
  }

  /**
   * Get system alerts
   */
  getAlerts(): Observable<Alert[]> {
    return this.http.get<Alert[]>(
      getApiUrl(ADMIN_ENDPOINTS.ALERTS)
    );
  }

  // ==================== Reports ====================

  /**
   * Generate system report
   */
  generateReport(request: SystemReportRequest): Observable<SystemReportResponse> {
    return this.http.post<SystemReportResponse>(
      getApiUrl(ADMIN_ENDPOINTS.GENERATE_REPORT),
      request
    );
  }

  // ==================== User Management ====================

  /**
   * List all users
   */
  getAllUsers(
    page: number = 0,
    size: number = 20,
    sortBy: string = 'createdAt',
    sortDirection: string = 'DESC'
  ): Observable<PageResponse<UserListItemResponse>> {
    return this.http.get<PageResponse<UserListItemResponse>>(
      getApiUrl(ADMIN_ENDPOINTS.USERS),
      {
        params: { page, size, sortBy, sortDir: sortDirection }
      }
    );
  }

  /**
   * Search users
   */
  searchUsers(request: UserSearchRequest): Observable<PageResponse<UserListItemResponse>> {
    return this.http.post<PageResponse<UserListItemResponse>>(
      getApiUrl(ADMIN_ENDPOINTS.USER_SEARCH),
      request
    );
  }

  /**
   * Get user details
   */
  getUserDetails(userId: number): Observable<UserDetailResponse> {
    return this.http.get<UserDetailResponse>(
      getApiUrl(ADMIN_ENDPOINTS.USER_DETAILS(userId))
    );
  }

  /**
   * Update user quota
   */
  updateUserQuota(userId: number, request: UpdateQuotaRequest): Observable<string> {
    return this.http.put<string>(
      getApiUrl(ADMIN_ENDPOINTS.UPDATE_QUOTA(userId)),
      request
    );
  }

  /**
   * Update user status
   */
  updateUserStatus(userId: number, request: UpdateUserStatusRequest): Observable<string> {
    return this.http.put<string>(
      getApiUrl(ADMIN_ENDPOINTS.UPDATE_STATUS(userId)),
      request
    );
  }

  /**
   * Delete user
   */
  deleteUser(userId: number): Observable<string> {
    return this.http.delete<string>(
      getApiUrl(ADMIN_ENDPOINTS.DELETE_USER(userId))
    );
  }

  // ==================== File Management ====================

  /**
   * List all files
   */
  getAllFiles(
    page: number = 0,
    size: number = 20,
    sortBy: string = 'uploadedAt',
    sortDirection: string = 'DESC'
  ): Observable<PageResponse<FileListItemResponse>> {
    return this.http.get<PageResponse<FileListItemResponse>>(
      getApiUrl(ADMIN_ENDPOINTS.FILES),
      {
        params: { page, size, sortBy, sortDir: sortDirection }
      }
    );
  }

  /**
   * Search all files
   */
  searchAllFiles(request: FileSearchRequest): Observable<PageResponse<FileListItemResponse>> {
    return this.http.post<PageResponse<FileListItemResponse>>(
      getApiUrl(ADMIN_ENDPOINTS.FILE_SEARCH),
      request
    );
  }

  /**
   * Delete any file
   */
  deleteFile(fileId: string): Observable<string> {
    return this.http.delete<string>(
      getApiUrl(ADMIN_ENDPOINTS.DELETE_FILE(fileId))
    );
  }

  /**
   * Bulk file operations
   */
  bulkFileOperation(request: BulkFileOperationRequest): Observable<BulkOperationResponse> {
    return this.http.post<BulkOperationResponse>(
      getApiUrl(ADMIN_ENDPOINTS.BULK_OPERATION),
      request
    );
  }

  // ==================== Statistics ====================

  /**
   * Get user statistics
   */
  getUserStatistics(): Observable<UserStatistics> {
    return this.http.get<UserStatistics>(
      getApiUrl(ADMIN_ENDPOINTS.STATS_USERS)
    );
  }

  /**
   * Get file statistics
   */
  getFileStatistics(): Observable<FileStatistics> {
    return this.http.get<FileStatistics>(
      getApiUrl(ADMIN_ENDPOINTS.STATS_FILES)
    );
  }

  /**
   * Get storage statistics
   */
  getStorageStatistics(): Observable<StorageStatistics> {
    return this.http.get<StorageStatistics>(
      getApiUrl(ADMIN_ENDPOINTS.STATS_STORAGE)
    );
  }

  /**
   * Get node statistics
   */
  getNodeStatistics(): Observable<NodeStatisticsData> {
    return this.http.get<NodeStatisticsData>(
      getApiUrl(ADMIN_ENDPOINTS.STATS_NODES)
    );
  }

  /**
   * Get transfer statistics
   */
  getTransferStatistics(): Observable<TransferStatistics> {
    return this.http.get<TransferStatistics>(
      getApiUrl(ADMIN_ENDPOINTS.STATS_TRANSFERS)
    );
  }
}
