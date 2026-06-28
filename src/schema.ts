export const typeDefs = `#graphql
  # The fields don't need a comma (,) in the end.
  # The (!) indicates this field is not nullable.
  type Game {
    id: ID!
    title: String!
    platform: [String!]!
    reviews: [Review!]
  }

  type Review {
    id: ID!
    rating: Int!
    content: String!
    game: Game!
    author: Author!
  }

  type Author {
    id: ID!
    name: String!
    verified: Boolean!
    reviews: [Review!]
  }
  # Query is NOT optional. It defines the entry points to the graph and the return types
  # of those entry points. "reviews", "games" and "authors" are entry points.
  type Query {
    reviews: [Review]
    review(id: ID!): Review
    games: [Game]
    game(id: ID!): Game
    authors: [Author]
    author(id: ID!): Author
  }
  type Mutation {
    addGame(game: AddGameInput!): Game
    deleteGame(id: ID!): [Game]
    addAuthor(name: String!, verified: Boolean!): Author
    updateGame(id: ID!, edits: UpdateGameInput!): Game
  }
  # This is not a actual data type, but telling GraphQL that
  # this is a collection of arguments used in the mutation.
  # In addAuthor, we do not group the arguments but use several top-level ones.
  # When mapping to TS types, the implementation does not need wrapping.
  input AddGameInput {
    title: String!
    platform: [String!]!
  }
  # The fields below are not required. You may edit the tile and/or platform alone.
  input UpdateGameInput {
    title: String
    platform: [String!]
  }
`

// scalar types: int, float, string, boolean, ID (graphQl uses as a key for data objects)
