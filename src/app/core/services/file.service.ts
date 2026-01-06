
import { Injectable } from '@angular/core';
import { HttpClient, HttpEvent, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  FileUploadResponse,
  FileMetadataResponse,
  FileListItemResponse,
  FileDetailResponse,
  FileUpdateRequest,
  FileSearchRequest,
  FileDownloadInfo
} from '../models/file.model';
import { PageResponse } from '../models/common.mode';
import { getApiUrl, FILE_ENDPOINTS, API_CONFIG } from '../constants/api.constants';

/**
 * File service
 * Handles file operations (upload, download, delete, search)
 */
@Injectable({
  providedIn: 'root'
})
export class FileService {

  constructor(private http: HttpClient) {}

  /**
   * Upload file with progress tracking
   */
  uploadFile(file: File): Observable<HttpEvent<FileUploadResponse>> {
    const formData = new FormData();
    formData.append('file', file);

    const request = new HttpRequest(
      'POST',
      getApiUrl(FILE_ENDPOINTS.UPLOAD),
      formData,
      {
        reportProgress: true
      }
    );

    return this.http.request<FileUploadResponse>(request);
  }

  /**
   * Upload file (simple version without progress)
   */
  uploadFileSimple(file: File): Observable<FileUploadResponse> {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post<FileUploadResponse>(
      getApiUrl(FILE_ENDPOINTS.UPLOAD),
      formData
    );
  }

  /**
   * List user files
   */
  listFiles(
    page: number = 0,
    size: number = 20,
    sortBy: string = 'uploadedAt',
    sortDirection: string = 'DESC'
  ): Observable<PageResponse<FileListItemResponse>> {
    return this.http.get<PageResponse<FileListItemResponse>>(
      getApiUrl(FILE_ENDPOINTS.LIST),
      {
        params: { page, size, sortBy, sortDir: sortDirection }
      }
    );
  }

  /**
   * Search files
   */
  searchFiles(request: FileSearchRequest): Observable<PageResponse<FileListItemResponse>> {
    return this.http.post<PageResponse<FileListItemResponse>>(
      getApiUrl(FILE_ENDPOINTS.SEARCH),
      request
    );
  }

  /**
   * Get file metadata
   */
  getFileMetadata(fileId: string): Observable<FileMetadataResponse> {
    return this.http.get<FileMetadataResponse>(
      getApiUrl(FILE_ENDPOINTS.GET_METADATA(fileId))
    );
  }

  /**
   * Get file details
   */
  getFileDetails(fileId: string): Observable<FileDetailResponse> {
    return this.http.get<FileDetailResponse>(
      getApiUrl(FILE_ENDPOINTS.GET_DETAILS(fileId))
    );
  }

  /**
   * Download file
   */
  downloadFile(fileId: string): Observable<Blob> {
    return this.http.get(
      getApiUrl(FILE_ENDPOINTS.DOWNLOAD(fileId)),
      { responseType: 'blob' }
    );
  }

  /**
   * Get file download URL
   */
  getDownloadUrl(fileId: string): string {
    return `${API_CONFIG.BASE_URL}${FILE_ENDPOINTS.DOWNLOAD(fileId)}`;
  }

  /**
   * Get file download info
   */
  getDownloadInfo(fileId: string): Observable<FileDownloadInfo> {
    return this.http.get<FileDownloadInfo>(
      getApiUrl(FILE_ENDPOINTS.GET_METADATA(fileId))
    );
  }

  /**
   * Update file (rename)
   */
  updateFile(fileId: string, request: FileUpdateRequest): Observable<FileMetadataResponse> {
    return this.http.put<FileMetadataResponse>(
      getApiUrl(FILE_ENDPOINTS.UPDATE(fileId)),
      request
    );
  }

  /**
   * Delete file
   */
  deleteFile(fileId: string): Observable<string> {
  return this.http.delete(
    getApiUrl(FILE_ENDPOINTS.DELETE(fileId)),
    { responseType: 'text' }  // Add this to handle plain text response
  );
}

  /**
   * Get file icon based on content type
   */
  getFileIcon(contentType: string): string {
    if (contentType.startsWith('image/')) {
      return 'photo';
    } else if (contentType.startsWith('video/')) {
      return 'videocam';
    } else if (contentType.startsWith('audio/')) {
      return 'audiotrack';
    } else if (contentType.includes('pdf')) {
      return 'picture_as_pdf';
    } else if (contentType.includes('word') || contentType.includes('document')) {
      return 'description';
    } else if (contentType.includes('excel') || contentType.includes('spreadsheet')) {
      return 'table_chart';
    } else if (contentType.includes('powerpoint') || contentType.includes('presentation')) {
      return 'slideshow';
    } else if (contentType.includes('zip') || contentType.includes('rar') || contentType.includes('archive')) {
      return 'archive';
    } else {
      return 'insert_drive_file';
    }
  }

  /**
   * Get file color based on content type
   */
  getFileColor(contentType: string): string {
    if (contentType.startsWith('image/')) {
      return '#4CAF50'; // Green
    } else if (contentType.startsWith('video/')) {
      return '#F44336'; // Red
    } else if (contentType.startsWith('audio/')) {
      return '#9C27B0'; // Purple
    } else if (contentType.includes('pdf')) {
      return '#F44336'; // Red
    } else if (contentType.includes('word') || contentType.includes('document')) {
      return '#2196F3'; // Blue
    } else if (contentType.includes('excel') || contentType.includes('spreadsheet')) {
      return '#4CAF50'; // Green
    } else if (contentType.includes('powerpoint') || contentType.includes('presentation')) {
      return '#FF9800'; // Orange
    } else if (contentType.includes('zip') || contentType.includes('archive')) {
      return '#795548'; // Brown
    } else {
      return '#9E9E9E'; // Grey
    }
  }
}
