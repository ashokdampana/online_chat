
const Message = require('../models/Message');
const asyncHandler = require('express-async-handler');

const sendMessage = asyncHandler(async (req, res) => {
    const { content, chatId } = req.body;

    const newMessage = new Message({
        sender: req.user._id,
        content,
        chat: chatId
    });
    const savedMessage = await newMessage.save();
    res.status(201).json({ savedMessage });
})


module.exports = {
    sendMessage
}
