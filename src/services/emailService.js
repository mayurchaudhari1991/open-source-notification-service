const logger = require("../utils/logger");

/**
 * Mock Email Service
 * In a real application, this would integrate with AWS SES, SendGrid, Mailgun, etc.
 */
class EmailService {
  async send(to, subject, body) {
    const delay = parseInt(process.env.MOCK_API_DELAY) || 500;
    const shouldDeliver = process.env.MOCK_EMAIL_DELIVERY !== "false";

    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!shouldDeliver) {
          logger.warn(`Email delivery disabled by config. Skipped sending to ${to}`);
          return reject(new Error("Email delivery disabled"));
        }

        // Mock successful delivery
        logger.info(`[MOCK EMAIL SENT] To: ${to} | Subject: ${subject}`);
        resolve({
          messageId: `mock-email-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          status: "delivered",
          timestamp: new Date().toISOString()
        });
      }, delay);
    });
  }
}

module.exports = new EmailService();
