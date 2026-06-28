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

interface AddGameInput {
  title: string;
  platform: string[];
}

interface AddGameArgs {
  game: AddGameInput;
}

interface AddAuthorArgs {
  name: string;
  verified: boolean;
}

interface UpdateGameInput {
  title: string;
  platform: string[];
}

interface UpdateGameArgs {
  id: string;
  edits: UpdateGameInput;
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
  Mutation: {
    addGame(_: unknown, args: AddGameArgs) {
      let game = {
        id: Math.floor(Math.random() * 10000).toString(),
        ...args.game
      };
      db.games.push(game);
      return game;
    },
    deleteGame(_: unknown, args: GameArgs) {
      db.games = db.games.filter(game => game.id !== args.id)
      return db.games;
    },
    addAuthor(_: unknown, args: AddAuthorArgs) {
      let author = {
        id: Math.floor(Math.random() * 10000).toString(),
        name: args.name,
        verified: args.verified
      };
      db.authors.push(author);
      return author;
    },
    updateGame(_: unknown, args: UpdateGameArgs) {
      db.games = db.games.map(game => {
        if (game.id === args.id) {
          return { ...game, ...args.edits };
        }
        return game;
      });
      return db.games.find(game => game.id === args.id);
    }
  }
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
