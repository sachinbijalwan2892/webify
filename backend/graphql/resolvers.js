const User = require('../models/Users');
const Thread = require('../models/Thread');
const Reply = require('../models/Reply');
const bcrypt = require('bcrypt');

const resolvers = {
  Query: {
    users: async () => await User.find(),

    threads: async () => 
      await Thread.find().populate('createdBy'),

    replies: async (_, { threadId }) =>
      await Reply.find({ threadId }).populate('createdBy'),
  },

  Mutation: {
    signup: async (_, { name, email, password }) => {
      const existingUser = await User.findOne({ email });
      if (existingUser)
        throw new Error('User already exists');
      const hashed = await bcrypt.hash(password, 10);
      const user = new User({ name, email, password: hashed });
      return await user.save();
    },

    createThread: async (_, { title, content }, { user }) => {
      if (!user || !user._id) throw new Error("Unauthorized: Please login first");

      const thread = new Thread({
        title,
        content,
        createdBy: user._id,
      });

      await thread.save();
      return await thread.populate('createdBy');
    },

    addReply: async (_, { threadId, parentReplyId = null, content }, { user }) => {
      if (!user || !user._id) throw new Error("Unauthorized: Please login first");

      const reply = new Reply({
        threadId,
        parentReplyId,
        content,
        createdBy: user._id,
      });

      await reply.save();
      return await reply.populate('createdBy');
    },
  },

  Thread: {
    
    replies: async (parent) => {
      return await Reply.find({ threadId: parent._id }).populate('createdBy');
    },
  },

  User: {
    threads: async (parent) => await Thread.find({ createdBy: parent._id }),
    replies: async (parent) => await Reply.find({ createdBy: parent._id }),
  },
};

module.exports = resolvers;
