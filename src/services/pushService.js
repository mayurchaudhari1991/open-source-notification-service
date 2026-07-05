const logger = require("../utils/logger");

/**
 * Mock Push Notification Service
 * In a real application, this would integrate with Firebase Cloud Messaging (FCM), Apple Push Notification service (APNs), etc.
 */
class PushService {
  async send(userId, title, message) {
    const delay = parseInt(process.env.MOCK_API_DELAY) || 500;
    const shouldDeliver = process.env.MOCK_PUSH_DELIVERY !== "false";

    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!shouldDeliver) {
          logger.warn(`Push delivery disabled by config. Skipped sending to user ${userId}`);
          return reject(new Error("Push delivery disabled"));
        }

        // Mock successful push notification delivery
        logger.info(`[MOCK PUSH SENT] User: ${userId} | Title: ${title}`);
        resolve({
          pushId: `mock-push-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          status: "sent",
          timestamp: new Date().toISOString()
        });
      }, delay);
    });
  }
}

module.exports = new PushService();
