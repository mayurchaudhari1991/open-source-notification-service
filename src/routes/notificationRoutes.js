const express = require("express");
const { sendEmail, sendPush } = require("../controllers/notificationController");

const router = express.Router();

router.post("/email", sendEmail);
router.post("/push", sendPush);

module.exports = router;
