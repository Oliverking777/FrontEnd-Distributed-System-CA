// src/environments/environment.ts

/**
 * Development Environment Configuration
 * This file is used during development (ng serve)
 */
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8089/api',
  apiTimeout: 60000, // 60 seconds

  // Feature flags
  features: {
    enableAnalytics: false,
    enableDebugMode: true,
    enableServiceWorker: false,
  },

  // Upload configuration
  upload: {
    maxFileSize: 100 * 1024 * 1024, // 100MB
    allowedFileTypes: '*',
    chunkSize: 5 * 1024 * 1024, // 5MB chunks for large files
  },

  // Pagination defaults
  pagination: {
    defaultPageSize: 20,
    pageSizeOptions: [10, 20, 50, 100],
  },

  // Token configuration
  token: {
    accessTokenKey: 'access_token',
    refreshTokenKey: 'refresh_token',
    userInfoKey: 'user_info',
  },

  // Notification duration (milliseconds)
  notification: {
    successDuration: 3000,
    errorDuration: 5000,
    warningDuration: 4000,
    infoDuration: 3000,
  },

  // Logging
  logging: {
    enableConsoleLogging: true,
    logLevel: 'debug', // 'debug' | 'info' | 'warn' | 'error'
  },

  // App metadata
  app: {
    name: 'Distributed Cloud Storage',
    version: '1.0.0',
    description: 'A distributed cloud storage system with multi-user support',
  }
};
