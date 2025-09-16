const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/all-users", authMiddleware, userController.getAllUsers);
router.get("/profile/:userId", authMiddleware, userController.getProfile);

module.exports = router;
