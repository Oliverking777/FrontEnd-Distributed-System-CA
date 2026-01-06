
export interface NodeRegistrationRequest {
  nodeId: string;
  nodeName: string;
  host: string;
  port: number;
  cpuCapacity: number;
  memoryCapacity: number;
  storageCapacity: number;
  bandwidthCapacity: number;
  storagePath: string;
}

export interface NodeResponse {
  id: number;
  nodeId: string;
  nodeName: string;
  host: string;
  port: number;
  status: string;
  resources: ResourceInfo;
  health: HealthInfo;
  createdAt: Date;
  updatedAt: Date;
}

export interface ResourceInfo {
  cpuCapacity: number;
  memoryCapacity: number;
  storageCapacity: number;
  usedStorage: number;
  availableStorage: number;
  storageUtilization: number;
  bandwidthCapacity: number;
  storageCapacityFormatted: string;
  usedStorageFormatted: string;
  availableStorageFormatted: string;
}

export interface HealthInfo {
  isHealthy: boolean;
  lastHeartbeat: Date;
  timeSinceLastHeartbeat: number;
  healthStatus: string;
}

export interface NodeListItemResponse {
  id: number;
  nodeId: string;
  nodeName: string;
  status: string;
  storageCapacity: number;
  usedStorage: number;
  availableStorage: number;
  storageUtilization: number;
  totalFiles: number;
  totalChunks: number;
  lastHeartbeat: Date;
  isHealthy: boolean;
}

export interface NodeDetailResponse {
  id: number;
  nodeId: string;
  nodeName: string;
  host: string;
  port: number;
  status: string;
  storagePath: string;
  resources: ResourceInfo;
  health: HealthInfo;
  statistics: NodeStatistics;
  createdAt: Date;
  updatedAt: Date;
}

export interface NodeStatistics {
  totalFiles: number;
  totalChunks: number;
  ownedFiles: number;
  replicaFiles: number;
  totalBytesStored: number;
  totalBytesTransferred: number;
  activeTransfers: number;
  completedTransfers: number;
  failedTransfers: number;
}

export interface NodeUpdateRequest {
  nodeName?: string;
  host?: string;
  port?: number;
  storageCapacity?: number;
  bandwidthCapacity?: number;
  status?: string;
}

export interface NodeHealthResponse {
  nodeId: string;
  nodeName: string;
  status: string;
  isHealthy: boolean;
  lastHeartbeat: Date;
  uptimeSeconds: number;
  metrics: ResourceMetrics;
}

export interface ResourceMetrics {
  cpuUsage: number;
  memoryUsage: number;
  storageUsage: number;
  bandwidthUsage: number;
  activeConnections: number;
}

export interface HeartbeatRequest {
  nodeId: string;
  status: string;
  usedStorage: number;
  metrics: ResourceMetrics;
}

export interface NodeFilesResponse {
  nodeId: string;
  nodeName: string;
  totalFiles: number;
  ownedFiles: number;
  replicaFiles: number;
  files: FileInfo[];
}

export interface FileInfo {
  fileId: string;
  fileName: string;
  fileSize: number;
  storageType: string;
  chunksOnNode: number;
  storedAt: Date;
}

// Node status enum
export enum NodeStatus {
  ONLINE = 'ONLINE',
  OFFLINE = 'OFFLINE',
  MAINTENANCE = 'MAINTENANCE',
  DEGRADED = 'DEGRADED'
}
