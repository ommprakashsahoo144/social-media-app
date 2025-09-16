const express = require("express");
const router = express.Router();
const chatController = require("../controllers/chatController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/save", authMiddleware, chatController.saveMessage);
router.get("/conv/:userId", authMiddleware, chatController.getConversation);

module.exports = router;
