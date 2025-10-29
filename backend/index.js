const express = require('express');
const dotenv = require('dotenv');
const dbConnect = require('./config/db');
const { ApolloServer } = require('apollo-server-express');
const typeDefs = require('./graphql/typeDefs');
const resolvers = require('./graphql/resolvers');
const threadRoutes = require('./routes/threadRoutes');
const replyRoutes = require('./routes/replyRoutes');
const authRoutes = require('./routes/authRoutes');
const jwt=require('jsonwebtoken');
const cors = require('cors');

dotenv.config();
dbConnect();

const app = express();
app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));


app.use('/api/threads', threadRoutes);
app.use('/api/replies', replyRoutes);
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => res.send('Hello World!'));


async function startServer() {
  const server = new ApolloServer({
  typeDefs,
  resolvers,
  context: ({ req }) => {
    const token = req.headers.authorization || "";
    if (token) {
      try {
        const decoded = jwt.verify(token.replace("Bearer ", ""), process.env.JWT_SECRET);
        return { user: decoded }; 
      } catch (err) {
        console.log("❌ Invalid or expired token");
      }
    }
    return {}; 
  },
});

  await server.start();
  server.applyMiddleware({ app, path: '/graphql' });

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`GraphQL endpoint: http://localhost:${PORT}/graphql`);
  });
}

startServer();
