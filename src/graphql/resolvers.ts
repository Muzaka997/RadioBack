import { albums, band } from "../data/radiohead.js";

export const resolvers = {
  Query: {
    band: () => band,
    albums: () => albums,
    album: (_parent: unknown, args: { id: string }) =>
      albums.find((album) => album.id === args.id) ?? null,
  },
};
