import { albums, band } from "../data/radiohead.js";

export const resolvers = {
  Query: {
    band: () => band,
    albums: () => albums,
    album: (_parent: unknown, args: { id: string }) => {
      const album = albums.find((item) => item.id === args.id);
      if (!album) return null;

      return {
        ...album,
        songs: album.songs.map((song) => ({
          ...song,
          description:
            song.description ??
            `"${song.title}" is track ${album.songs.indexOf(song) + 1} on Radiohead's ${album.title}, released in ${album.year}. It is part of the album's distinctive ${album.note.toLowerCase()} period.`,
          lyrics: song.lyrics ?? null,
        })),
      };
    },
  },
};
