export interface SystemStatisticsResponse {
  users: UserStatistics;
  files: FileStatistics;
  storage: StorageStatistics;
  nodes: NodeStatisticsData;
  transfers: TransferStatistics;
  systemHealth: SystemHealth;
  generatedAt: Date;
}

export interface UserStatistics {
  totalUsers: number;
  activeUsers: number;
  inactiveUsers: number;
  adminUsers: number;
  regularUsers: number;
  usersWithQuotaExceeded: number;
  newUsersToday: number;
  newUsersThisWeek: number;
  newUsersThisMonth: number;
}

export interface FileStatistics {
  totalFiles: number;
  activeFiles: number;
  deletedFiles: number;
  corruptedFiles: number;
  uploadingFiles: number;
  totalChunks: number;
  filesUploadedToday: number;
  filesUploadedThisWeek: number;
  filesUploadedThisMonth: number;
  filesByContentType: { [key: string]: number };
}

export interface StorageStatistics {
  totalCapacity: number;
  usedStorage: number;
  availableStorage: number;
  utilizationPercent: number;
  totalAllocatedQuota: number;
  totalUsedQuota: number;
  quotaUtilizationPercent: number;
  totalCapacityFormatted: string;
  usedStorageFormatted: string;
  availableStorageFormatted: string;
}

export interface NodeStatisticsData {
  totalNodes: number;
  onlineNodes: number;
  offlineNodes: number;
  maintenanceNodes: number;
  degradedNodes: number;
  averageNodeUtilization: number;
  nodeDetails: NodeInfo[];
}

export interface NodeInfo {
  nodeId: string;
  nodeName: string;
  status: string;
  capacity: number;
  used: number;
  utilization: number;
}

export interface TransferStatistics {
  totalTransfers: number;
  completedTransfers: number;
  failedTransfers: number;
  activeTransfers: number;
  transfersToday: number;
  transfersThisWeek: number;
  totalBytesTransferred: number;
  totalBytesTransferredFormatted: string;
  averageTransferSpeed: number;
}

export interface SystemHealth {
  overallStatus: string;
  issues: HealthIssue[];
  metrics: SystemMetrics;
}

export interface HealthIssue {
  severity: string;
  component: string;
  message: string;
  detectedAt: Date;
}

export interface SystemMetrics {
  cpuUsage: number;
  memoryUsage: number;
  diskUsage: number;
  networkUsage: number;
  activeConnections: number;
  uptime: number;
}

export interface DashboardSummaryResponse {
  quickStats: QuickStats;
  recentActivity: RecentActivity;
  alerts: Alert[];
  topUsers: TopUser[];
  topFiles: TopFile[];
}

export interface QuickStats {
  totalUsers: number;
  totalFiles: number;
  totalStorage: number;
  onlineNodes: number;
  activeTransfers: number;
}

export interface RecentActivity {
  activities: ActivityItem[];
}

export interface ActivityItem {
  type: string;
  description: string;
  username: string;
  timestamp: Date;
}

export interface Alert {
  severity: string;
  title: string;
  message: string;
  timestamp: Date;
  acknowledged: boolean;
}

export interface TopUser {
  username: string;
  totalFiles: number;
  storageUsed: number;
  storageUsedFormatted: string;
  utilizationPercent: number;
}

export interface TopFile {
  fileName: string;
  username: string;
  fileSize: number;
  fileSizeFormatted: string;
  uploadedAt: Date;
}

export interface SystemReportRequest {
  reportType: string;
  startDate: Date;
  endDate: Date;
  includeMetrics: string[];
  format: string;
}

export interface SystemReportResponse {
  reportId: string;
  reportType: string;
  generatedAt: Date;
  periodStart: Date;
  periodEnd: Date;
  data: ReportData;
  downloadUrl: string;
}

export interface ReportData {
  users: UserStatistics;
  files: FileStatistics;
  storage: StorageStatistics;
  transfers: TransferStatistics;
  insights: string[];
  recommendations: string[];
}

// Alert severity enum
export enum AlertSeverity {
  INFO = 'INFO',
  WARNING = 'WARNING',
  ERROR = 'ERROR',
  CRITICAL = 'CRITICAL'
}

// System health status enum
export enum HealthStatus {
  HEALTHY = 'HEALTHY',
  DEGRADED = 'DEGRADED',
  CRITICAL = 'CRITICAL'
}
