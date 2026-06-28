#GraphQL-ApolloServer Crash Project

#### Query and Mutation Samples

1. Query Sample with Related Data and Query Variable:
```
query ReviewQuery($id: ID!) {
  review(id: $id) {
    content,
    rating,
    game {
      title,
    },
    author {
      name,
      id,
    }
  }
}
```

2. Mutation Query Sample:
```
mutation AddAuthorMutation($name: String!, $verified: Boolean!) {
  addAuthor(name: $name, verified: $verified) {
    id,
    name,
    verified,
  }
}

mutation UpdateGameMutation($id: ID!, $edits: UpdateGameInput!) {
  updateGame(id: $id, edits: $edits) {
    id,
    title,
    platform,
  }
}

// On Apollo Explorer's Variables tab
{
  "id": "5",
  "edits": {
    "platform": ["XBox", "Twitch"]
  }
}
```
