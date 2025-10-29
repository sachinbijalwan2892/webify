const mongoose=require('mongoose');

const replySchema = new mongoose.Schema({
    threadId: 
    { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "Thread", required: true 
    },
    parentReplyId: 
    { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "Reply" 
    }, 
    content: 
    { 
        type: String, 
        required: true 
    },
    createdBy: 
    { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "user", 
        required: true },
    createdAt: 
    { 
        type: Date, 
        default: Date.now 
    }
});


module.exports=mongoose.model("Reply", replySchema);