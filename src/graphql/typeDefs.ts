export const typeDefs = `#graphql
  type Band {
    name: String!
    origin: String!
    formed: Int!
    description: String!
  }

  type Song {
    title: String!
    spotifyTrackId: ID!
    description: String
    lyrics: String
  }

  type Album {
    id: ID!
    title: String!
    year: Int!
    trackCount: Int!
    note: String!
    accent: String!
    description: String!
    songs: [Song!]!
    spotifyEmbedUrl: String!
  }

  type Query {
    band: Band!
    albums: [Album!]!
    album(id: ID!): Album
  }
`;
