const express = require('express');
const router = express.Router();
const threadController = require('../controllers/threadController');
const auth = require('../middleware/auth'); // JWT middleware

// Create a thread (only logged-in users)
router.post("/", auth, threadController.createThread);

// Delete a thread (only thread creator)
router.delete("/:id", auth, threadController.deleteThreads);

// 🧭 Get popular (most upvoted) threads
router.get("/popular", auth, threadController.getPopularThreads);

// Search threads by title/content/category
router.get("/search", auth, threadController.searchThreads);

// Get list of all unique categories
router.get("/categories", auth, threadController.getAllCategories);

// Get all threads created by logged-in user
router.get("/", auth, threadController.getThreads);

// Get a single thread by ID — keep this at the very end!
router.get("/:id", auth, threadController.getThreadById);

// 🆕 Toggle Upvote for a Thread
router.put("/:id/upvote", auth, threadController.toggleUpvote);

module.exports = router;
