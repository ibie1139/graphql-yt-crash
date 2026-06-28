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
`

// scalar types: int, float, string, boolean, ID (graphQl uses as a key for data objects)