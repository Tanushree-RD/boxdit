export interface SamplePoster {
  slug: string;
  src: string;
  title: string;
  year: number;
  /** Letterboxd average rating, out of 5. */
  rating: number;
  director: string;
}

/**
 * A hand-picked set from Letterboxd's highest-rated films. Ratings were read
 * from each film's public Letterboxd page and rounded to two decimals.
 */
export const TOP_FILMS: SamplePoster[] = [
  {
    slug: "12-angry-men",
    src: "/posters/12-angry-men.jpg",
    title: "12 Angry Men",
    year: 1957,
    rating: 4.63,
    director: "Sidney Lumet",
  },
  {
    slug: "the-shawshank-redemption",
    src: "/posters/the-shawshank-redemption.jpg",
    title: "The Shawshank Redemption",
    year: 1994,
    rating: 4.6,
    director: "Frank Darabont",
  },
  {
    slug: "seven-samurai",
    src: "/posters/seven-samurai.jpg",
    title: "Seven Samurai",
    year: 1954,
    rating: 4.6,
    director: "Akira Kurosawa",
  },
  {
    slug: "the-godfather-part-ii",
    src: "/posters/the-godfather-part-ii.jpg",
    title: "The Godfather Part II",
    year: 1974,
    rating: 4.59,
    director: "Francis Ford Coppola",
  },
  {
    slug: "city-of-god",
    src: "/posters/city-of-god.jpg",
    title: "City of God",
    year: 2002,
    rating: 4.58,
    director: "Fernando Meirelles",
  },
  {
    slug: "the-lord-of-the-rings-the-return-of-the-king",
    src: "/posters/the-lord-of-the-rings-the-return-of-the-king.jpg",
    title: "The Return of the King",
    year: 2003,
    rating: 4.56,
    director: "Peter Jackson",
  },
  {
    slug: "schindlers-list",
    src: "/posters/schindlers-list.jpg",
    title: "Schindler's List",
    year: 1993,
    rating: 4.55,
    director: "Steven Spielberg",
  },
  {
    slug: "the-godfather",
    src: "/posters/the-godfather.jpg",
    title: "The Godfather",
    year: 1972,
    rating: 4.51,
    director: "Francis Ford Coppola",
  },
  {
    slug: "parasite",
    src: "/posters/parasite.jpg",
    title: "Parasite",
    year: 2019,
    rating: 4.51,
    director: "Bong Joon Ho",
  },
  {
    slug: "the-dark-knight",
    src: "/posters/the-dark-knight.jpg",
    title: "The Dark Knight",
    year: 2008,
    rating: 4.5,
    director: "Christopher Nolan",
  },
  {
    slug: "interstellar",
    src: "/posters/interstellar.jpg",
    title: "Interstellar",
    year: 2014,
    rating: 4.46,
    director: "Christopher Nolan",
  },
  {
    slug: "goodfellas",
    src: "/posters/goodfellas.jpg",
    title: "GoodFellas",
    year: 1990,
    rating: 4.46,
    director: "Martin Scorsese",
  },
  {
    slug: "spirited-away",
    src: "/posters/spirited-away.jpg",
    title: "Spirited Away",
    year: 2001,
    rating: 4.43,
    director: "Hayao Miyazaki",
  },
  {
    slug: "whiplash",
    src: "/posters/whiplash.jpg",
    title: "Whiplash",
    year: 2014,
    rating: 4.42,
    director: "Damien Chazelle",
  },
  {
    slug: "in-the-mood-for-love",
    src: "/posters/in-the-mood-for-love.jpg",
    title: "In the Mood for Love",
    year: 2000,
    rating: 4.37,
    director: "Wong Kar-wai",
  },
  {
    slug: "the-silence-of-the-lambs",
    src: "/posters/the-silence-of-the-lambs.jpg",
    title: "The Silence of the Lambs",
    year: 1991,
    rating: 4.34,
    director: "Jonathan Demme",
  },
  {
    slug: "the-prestige",
    src: "/posters/the-prestige.jpg",
    title: "The Prestige",
    year: 2006,
    rating: 4.31,
    director: "Christopher Nolan",
  },
  {
    slug: "fight-club",
    src: "/posters/fight-club.jpg",
    title: "Fight Club",
    year: 1999,
    rating: 4.27,
    director: "David Fincher",
  },
  {
    slug: "pulp-fiction",
    src: "/posters/pulp-fiction.jpg",
    title: "Pulp Fiction",
    year: 1994,
    rating: 4.23,
    director: "Quentin Tarantino",
  },
  {
    slug: "the-matrix",
    src: "/posters/the-matrix.jpg",
    title: "The Matrix",
    year: 1999,
    rating: 4.18,
    director: "The Wachowskis",
  },
];

/** Kept for the real specimen report, which uses these films as evidence. */
export const SPECIMEN_POSTERS: SamplePoster[] = [
  {
    slug: "under-the-skin",
    src: "/posters/under-the-skin.jpg",
    title: "Under the Skin",
    year: 2013,
    rating: 3.6,
    director: "Jonathan Glazer",
  },
];

const ALL_POSTERS = [...TOP_FILMS, ...SPECIMEN_POSTERS];

export { ALL_POSTERS as SAMPLE_POSTERS };

export function getPoster(slug: string): SamplePoster {
  const poster = ALL_POSTERS.find((item) => item.slug === slug);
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
