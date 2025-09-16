const express = require("express");
const router = express.Router();
const friendController = require("../controllers/friendController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/request/:userId", authMiddleware, friendController.sendFriendRequest);
router.post("/respond/:requestId", authMiddleware, friendController.respondFriendRequest);
router.get("/me", authMiddleware, friendController.getMyFriendsAndRequests);

module.exports = router;
