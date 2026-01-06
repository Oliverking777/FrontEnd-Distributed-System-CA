export interface User {
  id: number;
  username: string;
  email: string;
  role: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfileResponse {
  id: number;
  username: string;
  email: string;
  role: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  storageQuota: StorageQuotaInfo;
  statistics: UserStatistics;
}

export interface UserUpdateRequest {
  email?: string;
  currentPassword?: string;
  newPassword?: string;
}

export interface StorageQuotaInfo {
  allocatedSpace: number;
  usedSpace: number;
  availableSpace: number;
  utilizationPercent: number;
  quotaExceeded: boolean;
  allocatedSpaceFormatted: string;
  usedSpaceFormatted: string;
  availableSpaceFormatted: string;
}

export interface UserStatistics {
  totalFiles: number;
  totalUploads: number;
  totalDownloads: number;
  activeFiles: number;
  deletedFiles: number;
  lastUploadAt: Date | null;
  lastLoginAt: Date | null;
}

export interface UserListItemResponse {
  id: number;
  username: string;
  email: string;
  role: string;
  isActive: boolean;
  allocatedSpace: number;
  usedSpace: number;
  utilizationPercent: number;
  totalFiles: number;
  createdAt: Date;
}

export interface UserDetailResponse {
  id: number;
  username: string;
  email: string;
  role: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  storageQuota: StorageQuotaInfo;
  statistics: UserStatistics;
  activitySummary: ActivitySummary;
}

export interface ActivitySummary {
  uploadsToday: number;
  downloadsToday: number;
  uploadsThisWeek: number;
  downloadsThisWeek: number;
  uploadsThisMonth: number;
  downloadsThisMonth: number;
}

export interface UpdateQuotaRequest {
  allocatedSpace: number;
}

export interface UpdateUserStatusRequest {
  isActive: boolean;
}

export interface UserSearchRequest {
  searchTerm?: string;
  role?: string;
  isActive?: boolean;
  page?: number;
  size?: number;
  sortBy?: string;
  sortDirection?: string;
}
