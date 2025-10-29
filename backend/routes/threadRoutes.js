const express = require('express');
const router = express.Router();
const threadController = require('../controllers/threadController');
const auth = require('../middleware/auth'); // JWT middleware

// Only logged-in users can create a thread
router.post("/", auth, threadController.createThread);

// Only the creator (logged-in user) can delete their thread
router.delete("/:id", auth, threadController.deleteThreads);

// Get only threads of the logged-in user
router.get("/", auth, threadController.getThreads);

module.exports = router;
