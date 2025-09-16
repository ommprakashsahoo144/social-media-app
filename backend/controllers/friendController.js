const User = require("../models/User");

exports.sendFriendRequest = async (req, res) => {
  try {
    const fromId = req.user.id;
    const toId = req.params.userId;
    if (fromId === toId) return res.status(400).json({ message: "Can't send to yourself" });

    const toUser = await User.findById(toId);
    if (!toUser) return res.status(404).json({ message: "User not found" });

    // already friends?
    if ((toUser.friends || []).map(String).includes(String(fromId))) {
      return res.status(400).json({ message: "Already friends" });
    }

    // duplicate request?
    const existing = (toUser.friendRequests || []).find(fr => fr.from.toString() === fromId);
    if (existing) return res.status(400).json({ message: "Request already sent" });

    toUser.friendRequests.push({ from: fromId, status: "pending" });
    await toUser.save();

    res.json({ message: "Request sent" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.respondFriendRequest = async (req, res) => {
  try {
    const userId = req.user.id;
    const { action } = req.body; // 'accept' or 'reject'
    const requestId = req.params.requestId;

    const user = await User.findById(userId);
    const reqDoc = user.friendRequests.id(requestId);
    if (!reqDoc) return res.status(404).json({ message: "Request not found" });

    if (action === "accept") {
      reqDoc.status = "accepted";
      user.friends = user.friends || [];
      if (!user.friends.map(String).includes(String(reqDoc.from))) user.friends.push(reqDoc.from);

      const fromUser = await User.findById(reqDoc.from);
      fromUser.friends = fromUser.friends || [];
      if (!fromUser.friends.map(String).includes(String(user._id))) fromUser.friends.push(user._id);
      await fromUser.save();
    } else if (action === "reject") {
      reqDoc.status = "rejected";
    } else {
      return res.status(400).json({ message: "Invalid action" });
    }

    await user.save();
    res.json({ message: `Request ${action}ed` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getMyFriendsAndRequests = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .select("-password")
      .populate("friends", "username profilePicture")
      .populate("friendRequests.from", "username profilePicture");
    res.json({ friends: user.friends || [], friendRequests: user.friendRequests || [] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
