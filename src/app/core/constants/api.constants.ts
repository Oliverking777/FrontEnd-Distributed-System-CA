import { environment } from '../../../environments/environment';

export const API_CONFIG = {
  BASE_URL: environment.apiUrl,
};

// Get full API URL
export const getApiUrl = (endpoint: string): string => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};

// Authentication endpoints
export const AUTH_ENDPOINTS = {
  REGISTER: '/auth/register',
  LOGIN: '/auth/login',
  LOGOUT: '/auth/logout',
  REFRESH_TOKEN: '/auth/refresh-token',
  FORGOT_PASSWORD: '/auth/forgot-password',
  CHANGE_PASSWORD: '/auth/change-password',
};

// User endpoints
export const USER_ENDPOINTS = {
  ME: '/users/me',
  UPDATE_PROFILE: '/users/me',
  QUOTA: '/users/me/quota',
  STATISTICS: '/users/me/statistics',
  DEACTIVATE: '/users/me',
};

// File endpoints
export const FILE_ENDPOINTS = {
  UPLOAD: '/files/upload',
  LIST: '/files',
  SEARCH: '/files/search',
  GET_METADATA: (fileId: string) => `/files/${fileId}`,
  GET_DETAILS: (fileId: string) => `/files/${fileId}/details`,
  DOWNLOAD: (fileId: string) => `/files/${fileId}/download`,
  UPDATE: (fileId: string) => `/files/${fileId}`,
  DELETE: (fileId: string) => `/files/${fileId}`,
};

// Admin endpoints
export const ADMIN_ENDPOINTS = {
  DASHBOARD: '/admin/dashboard',
  STATISTICS: '/admin/statistics',
  HEALTH: '/admin/health',
  ALERTS: '/admin/alerts',

  // Users
  USERS: '/admin/users',
  USER_SEARCH: '/admin/users/search',
  USER_DETAILS: (userId: number) => `/admin/users/${userId}`,
  UPDATE_QUOTA: (userId: number) => `/admin/users/${userId}/quota`,
  UPDATE_STATUS: (userId: number) => `/admin/users/${userId}/status`,
  DELETE_USER: (userId: number) => `/admin/users/${userId}`,

  // Files
  FILES: '/admin/files',
  FILE_SEARCH: '/admin/files/search',
  DELETE_FILE: (fileId: string) => `/admin/files/${fileId}`,
  BULK_OPERATION: '/admin/files/bulk',

  // Statistics
  STATS_USERS: '/admin/stats/users',
  STATS_FILES: '/admin/stats/files',
  STATS_STORAGE: '/admin/stats/storage',
  STATS_NODES: '/admin/stats/nodes',
  STATS_TRANSFERS: '/admin/stats/transfers',

  // Reports
  GENERATE_REPORT: '/admin/reports/generate',
};

// Node endpoints
export const NODE_ENDPOINTS = {
  REGISTER: '/nodes/register',
  LIST: '/nodes',
  GET_NODE: (nodeId: number) => `/nodes/${nodeId}`,
  UPDATE: (nodeId: number) => `/nodes/${nodeId}`,
  DELETE: (nodeId: number) => `/nodes/${nodeId}`,
  HEALTH: (nodeId: number) => `/nodes/${nodeId}/health`,
  HEARTBEAT: '/nodes/heartbeat',
  FILES: (nodeId: number) => `/nodes/${nodeId}/files`,
};

// Network endpoints
export const NETWORK_ENDPOINTS = {
  STATS: '/network/stats',
  HEALTH: '/network/health',
  STORAGE: '/network/storage',
  NODES: '/network/nodes',
  TRANSFERS: '/network/transfers',
};

// Storage keys for localStorage
export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
  USER_INFO: 'user_info',
  THEME: 'theme',
  LANGUAGE: 'language',
};

// HTTP headers
export const HTTP_HEADERS = {
  AUTHORIZATION: 'Authorization',
  CONTENT_TYPE: 'Content-Type',
  ACCEPT: 'Accept',
};

// Content types
export const CONTENT_TYPES = {
  JSON: 'application/json',
  FORM_DATA: 'multipart/form-data',
  TEXT: 'text/plain',
};

// Token prefix
export const TOKEN_PREFIX = 'Bearer ';

// API timeout (milliseconds)
export const API_TIMEOUT = 60000; // 60 seconds

// Max file upload size (bytes)
export const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100MB

// Pagination defaults
export const PAGINATION_DEFAULTS = {
  PAGE: 0,
  SIZE: 20,
  SORT_BY: 'createdAt',
  SORT_DIRECTION: 'DESC',
};
