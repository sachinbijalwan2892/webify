const { gql } = require('apollo-server-express');

const typeDefs = gql`
  type User {
    id: ID!
    name: String!
    email: String!
    threads: [Thread]
    replies: [Reply]
  }

  type Thread {
    id: ID!
    title: String!
    content: String!
    createdBy: User!
    createdAt: String
    replies: [Reply]
  }

  type Reply {
    id: ID!
    threadId: ID!
    parentReplyId: ID
    content: String!
    createdBy: User!
    createdAt: String
  }

  type Query {
    users: [User]
    threads: [Thread]
    replies(threadId: ID!): [Reply]
  }

  type Mutation {
    signup(name: String!, email: String!, password: String!): User
    createThread(title: String!, content: String!): Thread
    addReply(threadId: ID!, parentReplyId: ID, content: String!): Reply
  }
`;

module.exports = typeDefs;
