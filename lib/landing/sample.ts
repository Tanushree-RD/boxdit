export interface SamplePoster {
  slug: string;
  src: string;
  title: string;
  year: number;
}

export const SAMPLE_POSTERS: SamplePoster[] = [
  { slug: "under-the-skin", src: "/posters/under-the-skin.jpg", title: "Under the Skin", year: 2013 },
  { slug: "the-thing", src: "/posters/the-thing.jpg", title: "The Thing", year: 1982 },
  { slug: "past-lives", src: "/posters/past-lives.jpg", title: "Past Lives", year: 2023 },
  { slug: "the-shining", src: "/posters/the-shining.jpg", title: "The Shining", year: 1980 },
  { slug: "minari", src: "/posters/minari.jpg", title: "Minari", year: 2020 },
  { slug: "wicked", src: "/posters/wicked.jpg", title: "Wicked", year: 2024 },
  { slug: "the-devils", src: "/posters/the-devils.jpg", title: "The Devils", year: 1971 },
  { slug: "godzilla-minus-zero", src: "/posters/godzilla-minus-zero.jpg", title: "Godzilla Minus Zero", year: 2026 },
  { slug: "v-for-vendetta", src: "/posters/v-for-vendetta.jpg", title: "V for Vendetta", year: 2005 },
  { slug: "backrooms", src: "/posters/backrooms.jpg", title: "Backrooms", year: 2026 },
  { slug: "the-great-escape", src: "/posters/the-great-escape.jpg", title: "The Great Escape", year: 1963 },
];

export function getPoster(slug: string): SamplePoster {
  const poster = SAMPLE_POSTERS.find((item) => item.slug === slug);
  if (!poster) throw new Error(`Unknown sample poster: ${slug}`);
  return poster;
}

/** Real data from the cached @da7e report, used only as a labelled specimen. */
export const SAMPLE_PROFILE = {
  username: "da7e",
  displayName: "Dave Gonzales",
  filmCount: 1731,
  twin: {
    username: "christelle_b",
    alignment: 91,
    sharedRatings: 10,
  },
  signature: {
    title: "Under the Skin",
    year: 2013,
    rating: 4,
    poster: "/posters/under-the-skin.jpg",
  },
  blindSpot: {
    kind: "Unfinished director",
    name: "Stanley Kubrick",
    sample: "120-film sample",
  },
  shareImage: "/share-specimen.webp",
};
