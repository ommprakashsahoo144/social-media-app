const express = require("express");
const router = express.Router();
const postController = require("../controllers/postController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, postController.createPost);
router.get("/feed", authMiddleware, postController.getFeed);
router.put("/:postId/like", authMiddleware, postController.likePost);
router.post("/:postId/comment", authMiddleware, postController.commentPost);

module.exports = router;
