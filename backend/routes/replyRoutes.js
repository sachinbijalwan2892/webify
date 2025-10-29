const express = require('express');
const router = express.Router();
const replyController = require('../controllers/replyController');
const auth = require('../middleware/auth'); // JWT middleware

// Only logged-in users can add a reply
router.post("/", auth, replyController.addReply);

// Only logged-in users can fetch replies
router.get("/", auth, replyController.getReplies);

module.exports = router;
