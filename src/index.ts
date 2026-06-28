import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { typeDefs } from './schema.js';
import db from './_db.js';

interface GameArgs {
  id: string;
}

interface AuthorArgs {
  id: string;
}

interface ReviewArgs {
  id: string;
}

// The parent types below are DB-shaped.
interface Game {
  id: string;
  title: string;
  platform: string[];
}

interface Author {
  id: string;
  name: string;
  verified: boolean;
}

interface Review {
  id: string;
  rating: number;
  content: string;
  author_id: string;
  game_id: string;
}

const resolvers = {
  Query: {
    games() {
      return db.games;
    },
    game: (_: unknown, args: GameArgs) => {
      return db.games.find(game => game.id === args.id);
    },
    authors() {
      return db.authors;
    },
    author(_: unknown, args: AuthorArgs) {
      return db.authors.find(author => author.id === args.id);
    },
    reviews: () => { return db.reviews; },
    review: (_: unknown, args: ReviewArgs) => {
      return db.reviews.find((review) => review.id === args.id);
    },
  },
  Game: {
    reviews(parent: Game) {
      return db.reviews.filter((r) => r.game_id === parent.id);
    }
  },
  Author: {
    reviews: (parent: Author) => {
      return db.reviews.filter(r => r.author_id === parent.id);
    }
  },
  Review: {
    game(parent: Review) {
      return db.games.find(game => game.id === parent.game_id);
    },
    author(parent: Review) {
      return db.authors.find(author => author.id === parent.author_id);
    },
  },
}

// server setup
const server = new ApolloServer({
  // property "typeDefs" -- definitions of types of data
  typeDefs,
  // property "resolvers" -- handle queries and requests based on the schema
  resolvers,
});

// Passing an ApolloServer instance to the `startStandaloneServer` function:
// 1. creates an Express app
// 2. installs your ApolloServer instance as middleware
// 3. prepares your app to handle incoming requests
const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log(`Server ready at ${url}`);
