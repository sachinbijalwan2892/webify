const Thread = require('../models/Thread');
const Reply = require('../models/Reply');
const redisClient = require('../redis'); 


exports.createThread = async (req, res) => {
    try {
        const { title, content, category } = req.body; // 🆕 accept category too

        // Create new thread
        const thread = await Thread.create({
            title,
            content,
            category, // 🆕 include category in thread document
            createdBy: req.user._id
        });

        // Clear Redis cache for user threads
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

exports.getThreadById = async (req, res) => {
  try {
    const { id } = req.params;
    const thread = await Thread.findById(id)
      .populate("createdBy", "name email")
      .lean();

    if (!thread) {
      return res.status(404).json({ success: false, message: "Thread not found" });
    }

    res.json({ success: true, thread });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};


exports.toggleUpvote = async (req, res) => {
    try {
        const { id } = req.params; // thread ID
        const userId = req.user._id; // from auth middleware

        const thread = await Thread.findById(id);
        if (!thread) {
            return res.status(404).json({ message: "Thread not found", success: false });
        }

        const hasUpvoted = thread.upvotes.includes(userId);

        if (hasUpvoted) {
            // remove upvote
            thread.upvotes.pull(userId);
        } else {
            // add upvote
            thread.upvotes.push(userId);
        }

        await thread.save();

        // Clear relevant cache since data changed
        await redisClient.del(`threads:user:${thread.createdBy}`);

        res.status(200).json({
            message: hasUpvoted ? "Upvote removed" : "Upvoted successfully",
            success: true,
            upvoteCount: thread.upvotes.length
        });
    } catch (err) {
        res.status(500).json({ message: err.message, success: false });
    }
};

exports.getPopularThreads = async (req, res) => {
    try {
        // Find all threads, populate the creator's info, and sort by number of upvotes
        const threads = await Thread.find()
            .populate("createdBy", "username email") // show some user info
            .sort({ upvotes: -1, createdAt: -1 }) // most upvoted first, then newest
            .limit(20); // optional - limit to top 20 popular threads

        res.status(200).json({
            success: true,
            threads
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

// 🔍 Search threads by keyword or category
exports.searchThreads = async (req, res) => {
    try {
        const { query, category } = req.query;
        const filter = {};

        if (query) {
            filter.$or = [
                { title: { $regex: query, $options: "i" } },
                { content: { $regex: query, $options: "i" } }
            ];
        }

        if (category) {
            filter.category = { $regex: category, $options: "i" };
        }

        const threads = await Thread.find(filter)
            .populate("createdBy", "username email")
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            count: threads.length,
            threads
        });
    } catch (err) {
        res.status(400).json({
            message: err.message,
            success: false
        });
    }
};


// 🏷️ Get all distinct categories
exports.getAllCategories = async (req, res) => {
    try {
        const categories = await Thread.distinct("category");
        res.json({
            success: true,
            categories
        });
    } catch (err) {
        res.status(400).json({
            message: err.message,
            success: false
        });
    }
};
