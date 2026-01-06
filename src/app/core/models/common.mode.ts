export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: Date;
  path?: string;
}

export interface PageResponse<T> {
  content: T[];
  pageNumber: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
  isFirst: boolean;
  isLast: boolean;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface ErrorResponse {
  status: number;
  error: string;
  message: string;
  path: string;
  timestamp: Date;
  validationErrors?: ValidationError[];
}

export interface ValidationError {
  field: string;
  message: string;
  rejectedValue: any;
}

export interface MessageResponse {
  message: string;
  timestamp: Date;
}

export interface PaginationRequest {
  page: number;
  size: number;
  sortBy: string;
  sortDirection: 'ASC' | 'DESC';
}

export interface SortRequest {
  sortBy: string;
  sortDirection: 'ASC' | 'DESC';
}

export interface DateRangeRequest {
  startDate: Date;
  endDate: Date;
}

export interface CountResponse {
  count: number;
  label: string;
}

export interface ProgressResponse {
  current: number;
  total: number;
  percent: number;
  status: string;
  message: string;
}

export interface FileSizeInfo {
  bytes: number;
  formatted: string;
  unit: string;
}

export interface HealthCheckResponse {
  status: string;
  timestamp: Date;
  version: string;
  database: ComponentHealth;
  storage: ComponentHealth;
  nodes: ComponentHealth;
}

export interface ComponentHealth {
  status: string;
  message: string;
  responseTime: number;
}

// Pagination parameters
export class PaginationParams {
  page: number = 0;
  size: number = 20;
  sortBy: string = 'createdAt';
  sortDirection: 'ASC' | 'DESC' = 'DESC';

  constructor(params?: Partial<PaginationParams>) {
    if (params) {
      Object.assign(this, params);
    }
  }
}

// HTTP method types
export enum HttpMethod {
  GET = 'GET',
  POST = 'POST',
  PUT = 'PUT',
  DELETE = 'DELETE',
  PATCH = 'PATCH'
}

// User roles
export enum UserRole {
  USER = 'USER',
  ADMIN = 'ADMIN'
}

// Upload status
export enum UploadStatus {
  PENDING = 'PENDING',
  UPLOADING = 'UPLOADING',
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED'
}
