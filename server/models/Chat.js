const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema({
  name: String,
  isGroup: { type: Boolean, default: false },
  users: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
}, { timestamps: true });

module.exports = mongoose.model("Chat", chatSchema);
