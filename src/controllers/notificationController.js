const emailService = require("../services/emailService");
const pushService = require("../services/pushService");
const logger = require("../utils/logger");

const sendEmail = async (req, res, next) => {
  try {
    const { to, subject, body } = req.body;
    
    if (!to || !subject || !body) {
      return res.status(400).json({ error: "Missing required fields: to, subject, body" });
    }

    logger.info(`Received request to send email to ${to}`);
    const result = await emailService.send(to, subject, body);
    
    res.status(200).json({ success: true, message: "Email sent successfully", data: result });
  } catch (error) {
    logger.error("Failed to send email", error);
    next(error);
  }
};

const sendPush = async (req, res, next) => {
  try {
    const { userId, title, message } = req.body;
    
    if (!userId || !title || !message) {
      return res.status(400).json({ error: "Missing required fields: userId, title, message" });
    }

    logger.info(`Received request to send push notification to user ${userId}`);
    const result = await pushService.send(userId, title, message);
    
    res.status(200).json({ success: true, message: "Push notification sent successfully", data: result });
  } catch (error) {
    logger.error("Failed to send push notification", error);
    next(error);
  }
};

module.exports = {
  sendEmail,
  sendPush
};
