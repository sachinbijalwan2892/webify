const Reply = require('../models/Reply');


exports.addReply = async (req, res) => {
    try {
        const { threadId, parentReplyId = null, content } = req.body;

        const reply = await Reply.create({
            threadId,
            parentReplyId,
            content,
            createdBy: req.user._id
        });

        res.status(201).json({
            message: "Reply added successfully",
            success: true,
            reply
        });
    } catch (err) {
        res.status(400).json({
            message: err.message,
            success: false
        });
    }
};


exports.getReplies = async (req, res) => {
    try {
        const { threadId, parentReplyId = null, page = 1 } = req.query;
        const limit = 3;
        const skip = (page - 1) * limit;

        const replies = await Reply.find({ threadId, parentReplyId })
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit)
            .populate('createdBy', 'name email'); 

        res.json({
            success: true,
            replies
        });
    } catch (err) {
        res.status(400).json({
            message: err.message,
            success: false
        });
    }
};
