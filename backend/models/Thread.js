const mongoose = require('mongoose');

const threadSchema = new mongoose.Schema({
    title: { 
        type: String, 
        required: true 
    },
    content: { 
        type: String, 
        required: true 
    },
    createdBy: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "User", 
        required: true 
    },
    createdAt: { 
        type: Date, 
        default: Date.now 
    },
    upvotes: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    ],
    category: {
        type: String,
        trim: true
    }
});

threadSchema.virtual('id').get(function() {
    return this._id.toHexString();
});

threadSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model("Thread", threadSchema);
