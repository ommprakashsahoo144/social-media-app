const Post = require("../models/Post");
const User = require("../models/User");

exports.createPost = async (req, res) => {
  try {
    const author = req.user.id;
    const { caption, mediaUrl, mediaType } = req.body;
    const post = new Post({ author, caption, mediaUrl: mediaUrl || "", mediaType: mediaType || "none" });
    await post.save();
    const populated = await Post.findById(post._id).populate("author", "username profilePicture");
    res.status(201).json(populated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getFeed = async (req, res) => {
  try {
    const me = await User.findById(req.user.id);
    const ids = [me._id, ...(me.friends || [])];
    const posts = await Post.find({ author: { $in: ids } })
      .sort({ createdAt: -1 })
      .populate("author", "username profilePicture")
      .populate("comments.author", "username profilePicture");
    res.json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.likePost = async (req, res) => {
  try {
    const userId = req.user.id;
    const postId = req.params.postId;
    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: "Post not found" });

    const already = post.likes.map(String).includes(String(userId));
    if (already) {
      post.likes = post.likes.filter(l => l.toString() !== userId);
    } else {
      post.likes.push(userId);
    }
    await post.save();
    res.json({ liked: !already, likesCount: post.likes.length });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.commentPost = async (req, res) => {
  try {
    const userId = req.user.id;
    const postId = req.params.postId;
    const { text } = req.body;
    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: "Post not found" });

    post.comments.push({ author: userId, text });
    await post.save();
    const populated = await Post.findById(postId).populate("comments.author", "username profilePicture");
    res.json(populated.comments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
