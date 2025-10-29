const Thread = require('../models/Thread');
const Reply = require('../models/Reply');
const redisClient = require('../redis'); 


exports.createThread = async (req, res) => {
    try {
        const { title, content } = req.body;

        
        const thread = await Thread.create({
            title,
            content,
            createdBy: req.user._id
        });

        
        await redisClient.del(`threads:user:${req.user._id}`);

        res.status(201).json({
            message: "Thread created successfully",
            success: true,
            thread
        });
    } catch (err) {
        res.status(400).json({
            message: err.message,
            success: false
        });
    }
};


exports.deleteThreads = async (req, res) => {
    try {
        const { id } = req.params;

        const thread = await Thread.findById(id);
        if (!thread) return res.status(404).json({ message: "Thread not found", success: false });

        
        if (thread.createdBy.toString() !== req.user._id) {
            return res.status(403).json({ message: "You are not allowed to delete this thread", success: false });
        }

        await Reply.deleteMany({ threadId: id });
        await Thread.findByIdAndDelete(id);

        await redisClient.del(`threads:user:${req.user._id}`);

        res.json({ message: "Thread deleted successfully", success: true });
    } catch (err) {
        res.status(400).json({ message: err.message, success: false });
    }
};


exports.getThreads = async (req, res) => {
    try {
        const cacheKey = `threads:user:${req.user._id}`;

      
        const cachedThreads = await redisClient.get(cacheKey);
        if (cachedThreads) {
            return res.json({
                success: true,
                threads: JSON.parse(cachedThreads),
                cached: true
            });
        }

        
        const threads = await Thread.find({ createdBy: req.user._id }).sort({ createdAt: -1 });

        
        await redisClient.setEx(cacheKey, 60, JSON.stringify(threads));

        res.json({ success: true, threads, cached: false });
    } catch (err) {
        res.status(400).json({ message: err.message, success: false });
    }
};
