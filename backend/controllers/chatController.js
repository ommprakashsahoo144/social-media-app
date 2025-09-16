const Message = require("../models/Message");

exports.saveMessage = async (req, res) => {
  try {
    const from = req.user.id;
    const { to, text } = req.body;
    const m = new Message({ from, to, text });
    await m.save();
    res.json(m);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getConversation = async (req, res) => {
  try {
    const userId = req.user.id;
    const otherId = req.params.userId;
    const conv = await Message.find({
      $or: [{ from: userId, to: otherId }, { from: otherId, to: userId }],
    }).sort({ createdAt: 1 });
    res.json(conv);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
