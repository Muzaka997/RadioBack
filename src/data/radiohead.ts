export type Album = {
  id: string;
  title: string;
  year: number;
  trackCount: number;
  note: string;
  accent: string;
  description: string;
  songs: Song[];
  spotifyEmbedUrl: string;
};

export type Song = {
  title: string;
  spotifyTrackId: string;
  description?: string;
  lyrics?: string;
};

export const band = {
  name: "Radiohead",
  origin: "Abingdon, Oxfordshire",
  formed: 1985,
  description:
    "Formed in Oxfordshire in 1985, Radiohead have spent four decades making restless, adventurous music. From guitar-driven beginnings to strange new electronic landscapes, each record opens a different door.",
};

export const albums: Album[] = [
  {
    id: "pablo-honey",
    title: "Pablo Honey",
    year: 1993,
    trackCount: 12,
    note: "The beginning",
    accent: "#6d795b",
    spotifyEmbedUrl:
      "https://open.spotify.com/embed/album/3gBVdu4a1MMJVMy6vwPEb8?utm_source=oembed",
    description:
      "Radiohead's debut captures the band at the start of their journey: sharp guitar songs, restless energy, and the breakout single “Creep.”",
    songs: [
      {
        title: "You",
        spotifyTrackId: "5KZ0qobWEFl892YjIC02SE",
        description:
          "Opening Pablo Honey with restrained tension, “You” builds around Thom Yorke's voice and a slow, heavy guitar arrangement.",
        lyrics: `You are the sun the moon and stars
Are you and I could never run away from you
You try at working out chaotic things
And why should I believe myself, not you
It's like the world is gonna end so soon
And why should I believe myself?
Yeah
You, me, and everything
Caught in the fire
I can see me drowning
Caught in the fire
You, me, and everything
Caught in the fire
I can see me drowning
Caught in the fire`,
      },
      { title: "Creep", spotifyTrackId: "70LcF31zb1H0PyJoS1Sx1r" },
      { title: "How Do You?", spotifyTrackId: "5qsgK2wcodYCEbgbdCpYOG" },
      { title: "Stop Whispering", spotifyTrackId: "3CbAW3GjkBKfErt4LLbSzr" },
      { title: "Thinking About You", spotifyTrackId: "46tfxn5lP7Qsbz7NHsj9iu" },
      {
        title: "Anyone Can Play Guitar",
        spotifyTrackId: "23oUaizFBFVFI5PxJrkiO5",
      },
      { title: "Ripcord", spotifyTrackId: "2wOvYLilnDJfuPXGHGFAWZ" },
      { title: "Vegetable", spotifyTrackId: "6HbWoyinLdXPZmk6xONuKw" },
      { title: "Prove Yourself", spotifyTrackId: "0GDuL9TCO41PgsrKWBSGlm" },
      { title: "I Can't", spotifyTrackId: "13nQ70PnhDnTkYqCmdg3sy" },
      { title: "Lurgee", spotifyTrackId: "30C1FoJzEhNUILsxghioGz" },
      { title: "Blow Out", spotifyTrackId: "5XpcTQlNnfIQbiWE4hvYo7" },
    ],
  },
  {
    id: "the-bends",
    title: "The Bends",
    year: 1995,
    trackCount: 12,
    note: "Guitars in full flight",
    accent: "#8b6256",
    spotifyEmbedUrl:
      "https://open.spotify.com/embed/album/35UJLpClj5EDrhpNIi4DFg?utm_source=oembed",
    description:
      "A leap forward in scale and feeling, The Bends pairs soaring guitar arrangements with songs about distance, doubt, and connection.",
    songs: [
      { title: "Planet Telex", spotifyTrackId: "37JISltgxizbDAyNEEqkTY" },
      { title: "The Bends", spotifyTrackId: "7oDFvnqXkXuiZa1sACXobj" },
      { title: "High and Dry", spotifyTrackId: "2a1iMaoWQ5MnvLFBDv4qkf" },
      { title: "Fake Plastic Trees", spotifyTrackId: "73CKjW3vsUXRpy3NnX4H7F" },
      { title: "Bones", spotifyTrackId: "76RAlQcfuQknnQFruYDj6Q" },
      { title: "(Nice Dream)", spotifyTrackId: "1tZcw7GtIqviL32bzaKdSo" },
      { title: "Just", spotifyTrackId: "1dyTcli07c77mtQK3ahUZR" },
      { title: "My Iron Lung", spotifyTrackId: "0jyikFM0Umv0KlnrOEKtTG" },
      {
        title: "Bullet Proof... I Wish I Was",
        spotifyTrackId: "5XuU9htN358NTMCcqRvfDV",
      },
      { title: "Black Star", spotifyTrackId: "6UO72VSXEONxdfLyABihs9" },
      { title: "Sulk", spotifyTrackId: "1elQc2QcyuBkI8FUIbNvcy" },
      {
        title: "Street Spirit (Fade Out)",
        spotifyTrackId: "2QwObYJWyJTiozvs0RI7CF",
      },
    ],
  },
  {
    id: "ok-computer",
    title: "OK Computer",
    year: 1997,
    trackCount: 12,
    note: "A beautifully strange future",
    accent: "#596e74",
    spotifyEmbedUrl:
      "https://open.spotify.com/embed/album/6dVIqQ8qmQ5GBnJ9shOYGE?utm_source=oembed",
    description:
      "An expansive, uneasy record about modern life and technology, balancing intricate rock songs with moments of startling quiet.",
    songs: [
      { title: "Airbag", spotifyTrackId: "7c378mlmubSu7NGkLFa4sN" },
      { title: "Paranoid Android", spotifyTrackId: "6LgJvl0Xdtc73RJ1mmpotq" },
      {
        title: "Subterranean Homesick Alien",
        spotifyTrackId: "2CVV8PtUYYsux8XOzWkCP0",
      },
      {
        title: "Exit Music (For a Film)",
        spotifyTrackId: "0z1o5L7HJx562xZSATcIpY",
      },
      { title: "Let Down", spotifyTrackId: "2fuYa3Lx06QQJAm0MjztKr" },
      { title: "Karma Police", spotifyTrackId: "63OQupATfueTdZMWTxW03A" },
      { title: "Fitter Happier", spotifyTrackId: "6wnmRxEbwUK7WLyUtiRuT7" },
      { title: "Electioneering", spotifyTrackId: "0gTRROuntlrPQ64W3J2Etv" },
      {
        title: "Climbing Up the Walls",
        spotifyTrackId: "2PDQReEXBViVwkrbQ34vd7",
      },
      { title: "No Surprises", spotifyTrackId: "10nyNJ6zNy2YVYLrcwLccB" },
      { title: "Lucky", spotifyTrackId: "14xj58ZexBaEaHARb11Cqs" },
      { title: "The Tourist", spotifyTrackId: "1UuaWKypSkIHxFZD03zw4m" },
    ],
  },
  {
    id: "kid-a",
    title: "Kid A",
    year: 2000,
    trackCount: 10,
    note: "A new kind of signal",
    accent: "#6d6a86",
    spotifyEmbedUrl:
      "https://open.spotify.com/embed/album/6GjwtEZcfenmOf6l18N7T7?utm_source=oembed",
    description:
      "Kid A leaves familiar guitar-rock behind for electronic textures, unusual rhythms, and a mysterious world of sound.",
    songs: [
      {
        title: "Everything in Its Right Place",
        spotifyTrackId: "2kRFrWaLWiKq48YYVdGcm8",
      },
      { title: "Kid A", spotifyTrackId: "3QDahKSqLwYJYQRbILdzS6" },
      {
        title: "The National Anthem",
        spotifyTrackId: "4Wgj6jzoI2gYlumXdYAB8U",
      },
      {
        title: "How to Disappear Completely",
        spotifyTrackId: "2rtGaCAeYtmcIvuZsvgTf6",
      },
      { title: "Treefingers", spotifyTrackId: "4LrfsgQ5AGouvH3PlxW2PC" },
      { title: "Optimistic", spotifyTrackId: "1FoUsSi9BCTlNt2Vd7V8XA" },
      { title: "In Limbo", spotifyTrackId: "0xivCtzVVrdeq32s8EnOO6" },
      { title: "Idioteque", spotifyTrackId: "1W5XugQJGhnSATMI5n002M" },
      { title: "Morning Bell", spotifyTrackId: "4h37RgtBg9iynN3BIL5lFU" },
      {
        title: "Motion Picture Soundtrack",
        spotifyTrackId: "4SrRrB27n7fiRkQcPoKfpk",
      },
    ],
  },
  {
    id: "amnesiac",
    title: "Amnesiac",
    year: 2001,
    trackCount: 11,
    note: "Fragments from elsewhere",
    accent: "#947b4e",
    spotifyEmbedUrl:
      "https://open.spotify.com/embed/album/1HrMmB5useeZ0F5lHrMvl0?utm_source=oembed",
    description:
      "Drawn from the same creative period as Kid A, Amnesiac follows a more fragmented path through jazz, electronics, and shadowy songcraft.",
    songs: [
      {
        title: "Packt Like Sardines in a Crushd Tin Box",
        spotifyTrackId: "0tDn82XkoueVV5q9G7OUAv",
      },
      { title: "Pyramid Song", spotifyTrackId: "55q3Ro66yXWi9rsEddeEN4" },
      {
        title: "Pulk/Pull Revolving Doors",
        spotifyTrackId: "6AIq6WIkWBoRUb6kTVY8yU",
      },
      {
        title: "You and Whose Army?",
        spotifyTrackId: "7Hg6a7tZsVTkXnBUepjZU6",
      },
      { title: "I Might Be Wrong", spotifyTrackId: "5JZ1jTanqLWVuThmZ6XRAc" },
      { title: "Knives Out", spotifyTrackId: "521OhfIeThXJKiTyz0m883" },
      {
        title: "Morning Bell/Amnesiac",
        spotifyTrackId: "09rXQjOX61UGL36z76q8OS",
      },
      { title: "Dollars and Cents", spotifyTrackId: "0kSDNLOdJqpGhV2vtVFWmS" },
      { title: "Hunting Bears", spotifyTrackId: "3LpAIBGaRKXqgDzEV25Bh7" },
      {
        title: "Like Spinning Plates",
        spotifyTrackId: "1irS6wtXCUUF5ytfPqOzpM",
      },
      {
        title: "Life in a Glasshouse",
        spotifyTrackId: "5xJc58mBWz68WhwU2n5seR",
      },
    ],
  },
  {
    id: "hail-to-the-thief",
    title: "Hail to the Thief",
    year: 2003,
    trackCount: 14,
    note: "Restless and electric",
    accent: "#756653",
    spotifyEmbedUrl:
      "https://open.spotify.com/embed/album/5mzoI3VH0ZWk1pLFR6RoYy?utm_source=oembed",
    description:
      "Restless and politically charged, Hail to the Thief brings together the band's electronic experiments and a renewed burst of guitar energy.",
    songs: [
      { title: "2 + 2 = 5", spotifyTrackId: "4xkcGfpM9RwB4IiQ7yx2dB" },
      { title: "Sit Down. Stand Up", spotifyTrackId: "6MKWCO8g2W05UcaFyfQ6Cl" },
      { title: "Sail to the Moon", spotifyTrackId: "7tFsUfrmyBvLdvIByreecz" },
      { title: "Backdrifts", spotifyTrackId: "32dgxT0S7Tv5p83DgT6iCT" },
      { title: "Go to Sleep", spotifyTrackId: "42BeMThJuzIQe1oQvhDwgl" },
      {
        title: "Where I End and You Begin",
        spotifyTrackId: "2dDqsUr11Mv0qhXByNfbJx",
      },
      {
        title: "We Suck Young Blood",
        spotifyTrackId: "0dco6ZSO8vnL2fHRi10XSY",
      },
      { title: "The Gloaming", spotifyTrackId: "3qhLTNphwAepIyHJF9ZMv0" },
      { title: "There There", spotifyTrackId: "5h4y42RUKwYKYWgutNwvKP" },
      { title: "I Will", spotifyTrackId: "6GMGuW9ne8D3CvjkJoKJeg" },
      {
        title: "A Punchup at a Wedding",
        spotifyTrackId: "5kDi4uwQnHM920ElxNdzUO",
      },
      { title: "Myxomatosis", spotifyTrackId: "3MW7yZK3kKtjsmJpsvBwyf" },
      { title: "Scatterbrain", spotifyTrackId: "0mEOPRobXw671f2H68XzoB" },
      { title: "A Wolf at the Door", spotifyTrackId: "3OHevW2cUT176DXWV0lHg9" },
    ],
  },
  {
    id: "in-rainbows",
    title: "In Rainbows",
    year: 2007,
    trackCount: 10,
    note: "Warmth in every colour",
    accent: "#bd714f",
    spotifyEmbedUrl:
      "https://open.spotify.com/embed/album/5vkqYmiPBYLaalcmjujWxK?utm_source=oembed",
    description:
      "Rich, intimate, and rhythmically alive, In Rainbows folds intricate arrangements into some of the band's most immediate songs.",
    songs: [
      { title: "15 Step", spotifyTrackId: "4oXg7xT4ksBxHTx8PcmSXw" },
      { title: "Bodysnatchers", spotifyTrackId: "4pWIwnnqx8k01fuF95UMIg" },
      { title: "Nude", spotifyTrackId: "35YyxFpE0ZTOoqFx5bADW8" },
      {
        title: "Weird Fishes/Arpeggi",
        spotifyTrackId: "4wajJ1o7jWIg62YqpkHC7S",
      },
      { title: "All I Need", spotifyTrackId: "5Qv2Nby1xTr9pQyjkrc94J" },
      { title: "Faust Arp", spotifyTrackId: "15irEKZ9D6FQqLoZ1qJ1Cx" },
      { title: "Reckoner", spotifyTrackId: "02ppMPbg1OtEdHgoPqoqju" },
      { title: "House of Cards", spotifyTrackId: "48X4D1FYOShPz2VF3YdfCF" },
      {
        title: "Jigsaw Falling into Place",
        spotifyTrackId: "0YJ9FWWHn9EfnN0lHwbzvV",
      },
      { title: "Videotape", spotifyTrackId: "4T1iiabe7G0UjWQJCY6NE2" },
    ],
  },
  {
    id: "the-king-of-limbs",
    title: "The King of Limbs",
    year: 2011,
    trackCount: 8,
    note: "Rhythms take root",
    accent: "#62735d",
    spotifyEmbedUrl:
      "https://open.spotify.com/embed/album/3P17levwUPzmFfLYdAK3A7?utm_source=oembed",
    description:
      "A compact, groove-led album built from looping percussion, layered voices, and songs that gradually unfold like a living canopy.",
    songs: [
      { title: "Bloom", spotifyTrackId: "2HO0MwfNYxJa2zwo6vrQMT" },
      { title: "Morning Mr Magpie", spotifyTrackId: "0LP2TRYiYtwpV9qbvedm3Y" },
      { title: "Little by Little", spotifyTrackId: "1R5qCDSE1XEiSDMkA0LAhf" },
      { title: "Feral", spotifyTrackId: "7pEP2RXIZNXaI24enG8cyL" },
      { title: "Lotus Flower", spotifyTrackId: "2QeutlLcJf2V1cMUUsDFT1" },
      { title: "Codex", spotifyTrackId: "6ttYF5VadzTssGV2i1Q08T" },
      { title: "Give Up the Ghost", spotifyTrackId: "05NZMYuLR71Z3qrZOUiUm2" },
      { title: "Separator", spotifyTrackId: "2fV57qob1dYMJKEfTwHOt1" },
    ],
  },
  {
    id: "a-moon-shaped-pool",
    title: "A Moon Shaped Pool",
    year: 2016,
    trackCount: 11,
    note: "A quiet, beautiful ache",
    accent: "#677f87",
    spotifyEmbedUrl:
      "https://open.spotify.com/embed/album/2ix8vWvvSp2Yo7rKMiWpkg?utm_source=oembed",
    description:
      "Orchestral strings and delicate electronic details shape this reflective album, where old songs find new forms alongside new ones.",
    songs: [
      { title: "Burn the Witch", spotifyTrackId: "3DpuYpzkvUWXbmzCm6pfzR" },
      { title: "Daydreaming", spotifyTrackId: "1Rd5OVjqDAr5xC96MHt448" },
      { title: "Decks Dark", spotifyTrackId: "4mRSbPLnOm54ttkTYvxxSY" },
      { title: "Desert Island Disk", spotifyTrackId: "0eLVt8CGVdNnyMcfP38kDi" },
      { title: "Ful Stop", spotifyTrackId: "6nOsTV3cMjLh3k6Wpk468L" },
      { title: "Glass Eyes", spotifyTrackId: "0uOeAmfdyaekD2RIGwCDwq" },
      { title: "Identikit", spotifyTrackId: "135WMJorhiGvPe50XF54D9" },
      { title: "The Numbers", spotifyTrackId: "1GnFQL9XnxrXFloKm1yjuW" },
      { title: "Present Tense", spotifyTrackId: "7KHQtpLpoIV3Wfu22YQT8y" },
      {
        title:
          "Tinker Tailor Soldier Sailor Rich Man Poor Man Beggar Man Thief",
        spotifyTrackId: "3YQVYTkonczhXyj31HH4AK",
      },
      { title: "True Love Waits", spotifyTrackId: "07XaOyTS5hyaWiUK1Bc3bR" },
    ],
  },
];
