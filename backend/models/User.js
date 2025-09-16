const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      match: /^[A-Za-z\s]+$/, // only letters + spaces
    },
    email: {
      type: String,
      required: true,
      unique: true,
      match: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    // ✅ Profile info
    bio: { type: String, default: "" },
    profilePic: {
      type: String,
      default: "https://i.pravatar.cc/150?img=1", // placeholder avatar
    },

    // ✅ Friend system
    friends: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    friendRequests: [
      {
        from: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        status: { type: String, enum: ["pending", "accepted", "rejected"], default: "pending" },
      },
    ],

    // ✅ Posts (store IDs of posts authored by user)
    posts: [{ type: mongoose.Schema.Types.ObjectId, ref: "Post" }],

    // ✅ Live chat references (conversations/messages)
    messages: [
      {
        sender: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        receiver: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        text: String,
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
