export interface FileUploadResponse {
  fileId: string;
  fileName: string;
  originalFileName: string;
  fileSize: number;
  contentType: string;
  status: string;
  checksum: string;
  totalChunks: number;
  ownerNodeId: string;
  replicaNodeIds: string[];
  uploadedAt: Date;
  message: string;
}

export interface FileMetadataResponse {
  id: string;
  fileName: string;
  originalFileName: string;
  fileSize: number;
  fileSizeFormatted: string;
  contentType: string;
  status: string;
  checksum: string;
  uploadedAt: Date;
  lastModified: Date;
  owner: OwnerInfo;
  storageInfo: StorageInfo;
  chunkInfo: ChunkInfo;
}

export interface FileListItemResponse {
  id: string;
  fileName: string;
  originalFileName: string;
  fileSize: number;
  fileSizeFormatted: string;
  contentType: string;
  status: string;
  uploadedAt: Date;
  lastModified: Date;
  ownerUsername: string;
  replicationFactor: number;
}

export interface OwnerInfo {
  userId: number;
  username: string;
  email: string;
}

export interface StorageInfo {
  ownerNodeId: string;
  ownerNodeName: string;
  replicaNodeIds: string[];
  replicaNodeNames: string[];
  replicationFactor: number;
}

export interface ChunkInfo {
  totalChunks: number;
  storedChunks: number;
  pendingChunks: number;
  failedChunks: number;
  allChunksStored: boolean;
}

export interface FileDetailResponse {
  id: string;
  fileName: string;
  originalFileName: string;
  fileSize: number;
  fileSizeFormatted: string;
  contentType: string;
  status: string;
  checksum: string;
  uploadedAt: Date;
  lastModified: Date;
  owner: OwnerInfo;
  storageInfo: StorageInfo;
  chunks: ChunkDetailResponse[];
}

export interface ChunkDetailResponse {
  id: number;
  chunkIndex: number;
  chunkSize: number;
  chunkSizeFormatted: string;
  checksum: string;
  status: string;
  storedNodeId: string;
  storedNodeName: string;
  storagePath: string;
  createdAt: Date;
  storedAt: Date;
}

export interface FileUpdateRequest {
  fileName: string;
}

export interface FileSearchRequest {
  searchTerm?: string;
  contentType?: string;
  status?: string;
  uploadedAfter?: Date;
  uploadedBefore?: Date;
  minSize?: number;
  maxSize?: number;
  page?: number;
  size?: number;
  sortBy?: string;
  sortDirection?: string;
}

export interface FileDownloadInfo {
  fileId: string;
  fileName: string;
  contentType: string;
  fileSize: number;
  checksum: string;
  isAvailable: boolean;
  message: string;
}

export interface BulkFileOperationRequest {
  fileIds: string[];
  operation: string;
}

export interface BulkOperationResponse {
  totalRequested: number;
  successful: number;
  failed: number;
  results: OperationResult[];
}

export interface OperationResult {
  fileId: string;
  fileName: string;
  success: boolean;
  message: string;
}

// File status enum
export enum FileStatus {
  UPLOADING = 'UPLOADING',
  ACTIVE = 'ACTIVE',
  DELETED = 'DELETED',
  CORRUPTED = 'CORRUPTED'
}

// Content type categories
export enum ContentTypeCategory {
  IMAGE = 'IMAGE',
  VIDEO = 'VIDEO',
  AUDIO = 'AUDIO',
  DOCUMENT = 'DOCUMENT',
  ARCHIVE = 'ARCHIVE',
  OTHER = 'OTHER'
}
