/**
 * Simple Logger Utility
 * In a real application, consider using Winston or Pino for structured logging
 */
const logger = {
  info: (message, ...meta) => {
    console.log(`[INFO] ${new Date().toISOString()} - ${message}`, meta.length ? meta : "");
  },
  warn: (message, ...meta) => {
    console.warn(`[WARN] ${new Date().toISOString()} - ${message}`, meta.length ? meta : "");
  },
  error: (message, error) => {
    console.error(`[ERROR] ${new Date().toISOString()} - ${message}`);
    if (error) {
      console.error(error.stack || error);
    }
  }
};

module.exports = logger;
