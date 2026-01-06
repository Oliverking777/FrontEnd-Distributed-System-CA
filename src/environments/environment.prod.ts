
export const environment = {
  production: true,
  apiUrl: 'https://api.yourdomain.com/api', // UPDATE THIS IN PRODUCTION
  apiTimeout: 60000, // 60 seconds

  // Feature flags
  features: {
    enableAnalytics: true,
    enableDebugMode: false,
    enableServiceWorker: true,
  },

  // Upload configuration
  upload: {
    maxFileSize: 100 * 1024 * 1024, // 100MB
    allowedFileTypes: '*',
    chunkSize: 5 * 1024 * 1024, // 5MB chunks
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
    enableConsoleLogging: false,
    logLevel: 'error', // Only log errors in production
  },

  // App metadata
  app: {
    name: 'Distributed Cloud Storage',
    version: '1.0.0',
    description: 'A distributed cloud storage system with multi-user support',
  }
};
