import assert from "node:assert/strict";
import {
  attachBlindSpotFixes,
  buildSignatureFilm,
  findBlindSpots,
} from "../lib/insights/map.ts";

function pass(message) {
  console.log(`✅ PASS: ${message}`);
}

function film(slug, year, overrides = {}) {
  return {
    name: overrides.name ?? slug,
    slug,
    link: `https://letterboxd.com/film/${slug}/`,
    year,
    posterUrl: null,
  };
}

function diary(slug, rating) {
  return {
    title: slug,
    link: `https://letterboxd.com/tester/film/${slug}/`,
    pubDate: "",
    watchedDate: null,
    filmTitle: slug,
    filmYear: null,
    rating,
    rewatch: false,
    reviewText: null,
    posterUrl: null,
  };
}

function detail(slug, overrides = {}) {
  return {
    slug,
    title: overrides.title ?? slug,
    releaseYear: overrides.year ?? 1995,
    directors: overrides.directors ?? [],
    genres: overrides.genres ?? ["Drama"],
    cast: [],
    runtime: overrides.runtime ?? 100,
    countries: overrides.countries ?? [],
    languages: overrides.languages ?? ["English"],
    studios: [],
    rating: overrides.communityRating ?? 3.5,
    posterUrl: overrides.posterUrl ?? null,
    backdropUrl: null,
  };
}

function profile(overrides = {}) {
  return {
    films: overrides.films ?? [],
    recentActivity: overrides.diary ?? [],
    watchlist: overrides.watchlist ?? [],
  };
}

console.log("\nSignature film");

const centralDetails = [];
const centralDiary = [];
for (let index = 0; index < 31; index++) {
  const slug = `drama-${index}`;
  centralDetails.push(detail(slug, { title: `Drama ${index}` }));
  centralDiary.push(diary(slug, 4));
}
centralDetails.push(
  detail("centerpiece", { title: "Centerpiece", year: 1996, runtime: 102 })
);
centralDiary.push(diary("centerpiece", 5));
centralDetails.push(
  detail("outlier", {
    title: "Outlier",
    year: 2021,
    genres: ["Horror"],
    runtime: 180,
    communityRating: 4.4,
  })
);
centralDiary.push(diary("outlier", 4.5));

const centralProfile = profile({ diary: centralDiary });
const signature = buildSignatureFilm(centralProfile, centralDetails);
assert(signature !== null, "signature is returned with 30+ rated films");
assert(signature.title === "Centerpiece", "signature is the central, loved film");
assert(signature.userRating === 5, "signature carries the real user rating");
assert(signature.sampleSize === 33, "signature reports the enriched rated sample");
assert(signature.reasons.length === 3, "signature carries three reasons");
assert(
  signature.reasons.some((reason) => reason.includes("Drama is the spine")),
  "genre reason matches the signature metadata"
);
assert(
  signature.reasons.some((reason) => reason.includes("1990s are your home decade")),
  "decade reason matches the signature metadata"
);
assert(
  signature.reasons.some((reason) => reason.includes("You give it 5.0★")),
  "rating reason carries the real rating"
);
assert(
  signature.slug === "centerpiece",
  "signature slug is normalized for linking"
);
pass("signature is central, rated, and explained by its metadata");

const thinSignature = buildSignatureFilm(
  profile({ diary: centralDiary.slice(0, 29) }),
  centralDetails.slice(0, 29)
);
assert(thinSignature === null, "signature is withheld below 30 rated films");
pass("signature is withheld when the rated sample is too thin");

const unratedNeighbour = detail("unrated-neighbour", {
  title: "Unrated Neighbour",
  year: 1995,
  runtime: 100,
  communityRating: 3.5,
});
const signatureWithUnrated = buildSignatureFilm(
  centralProfile,
  [...centralDetails, unratedNeighbour]
);
assert(
  signatureWithUnrated !== null && signatureWithUnrated.userRating !== null,
  "an unrated central film never becomes the signature"
);
pass("signature candidates are restricted to rated films");

console.log("\nBlind spots");

const library = [];
for (let index = 0; index < 30; index++) library.push(film(`70s-${index}`, 1975));
for (let index = 0; index < 40; index++) library.push(film(`90s-${index}`, 1995));
for (let index = 0; index < 50; index++) library.push(film(`00s-${index}`, 2005));

const decadeSpots = findBlindSpots(profile({ films: library }), []);
assert(decadeSpots.length === 1, "missing decade is the only full-library spot");
assert(decadeSpots[0].kind === "decade", "missing decade has the right kind");
assert(decadeSpots[0].target === "1980s", "missing decade targets the real gap");
assert(decadeSpots[0].sampleSize === null, "missing decade is a full-library claim");
assert(
  decadeSpots[0].evidence.includes("zero from the 1980s"),
  "missing decade evidence names the gap"
);
assert(
  decadeSpots[0].fallbackHref ===
    "https://letterboxd.com/films/decade/1980s/",
  "missing decade has a discovery link"
);
pass("missing decade is computed from the full library");

const smallLibrary = library.slice(0, 99);
assert(
  findBlindSpots(profile({ films: smallLibrary }), []).length === 0,
  "missing decade is skipped below 100 films"
);
pass("missing decade is withheld for small libraries");

const englishDetails = [];
for (let index = 0; index < 58; index++) {
  englishDetails.push(detail(`english-${index}`, { languages: ["English"] }));
}
const twoFrench = [
  ...englishDetails,
  detail("french-1", { languages: ["French"] }),
  detail("french-2", { languages: ["French"] }),
];
const languageSpots = findBlindSpots(profile(), twoFrench);
assert(languageSpots.length === 1, "language skew is surfaced");
assert(languageSpots[0].kind === "language", "language spot has the right kind");
assert(languageSpots[0].target === "French", "language spot names the top language");
assert(languageSpots[0].sampleSize === 60, "language spot reports its sample");
assert(
  languageSpots[0].evidence.includes("2 are non-English, mostly French (3%)"),
  "language evidence states the real count"
);
assert(
  languageSpots[0].fallbackHref ===
    "https://letterboxd.com/films/language/french/",
  "language spot links to the real language page"
);
pass("language skew is labelled with its sample size");

const threeFrench = [
  ...englishDetails.slice(0, 57),
  detail("french-3", { languages: ["French"] }),
  ...twoFrench.slice(58),
];
assert(
  threeFrench.length === 60 && findBlindSpots(profile(), threeFrench).length === 0,
  "language skew is not flagged at five percent"
);
assert(
  findBlindSpots(profile(), twoFrench.slice(0, 59)).length === 0,
  "language skew needs a 60-film sample"
);
pass("language skew respects its thresholds");

const directorDetails = [];
const directorDiary = [];
for (let index = 0; index < 29; index++) {
  const slug = `other-${index}`;
  directorDetails.push(
    detail(slug, { title: `Other ${index}`, directors: [`Director ${index}`] })
  );
  directorDiary.push(diary(slug, 3));
}
directorDetails.push(
  detail("arrival", {
    title: "Arrival",
    year: 2016,
    genres: ["Science Fiction", "Drama"],
    directors: ["Denis Villeneuve"],
    communityRating: 4.0,
  })
);
directorDiary.push(diary("arrival", 5));

const directorSpots = findBlindSpots(
  profile({ diary: directorDiary }),
  directorDetails
);
assert(directorSpots.length === 1, "unfinished director is surfaced");
assert(directorSpots[0].kind === "director", "director spot has the right kind");
assert(
  directorSpots[0].target === "Denis Villeneuve",
  "director spot names the real director"
);
assert(
  directorSpots[0].evidence.includes("Arrival") &&
    directorSpots[0].evidence.includes("5.0★") &&
    directorSpots[0].evidence.includes("Denis Villeneuve"),
  "director evidence carries the film, rating, and director"
);
assert(
  directorSpots[0].fallbackHref ===
    "https://letterboxd.com/director/denis-villeneuve/",
  "director spot links to the real filmography"
);
pass("unfinished director is derived from the enriched sample");

assert(
  findBlindSpots(
    profile({ diary: directorDiary.slice(0, 29) }),
    directorDetails.slice(0, 29)
  ).length === 0,
  "director spot needs a 30-film sample"
);
pass("unfinished director respects the sample threshold");

const allSpots = findBlindSpots(
  profile({ films: library, diary: directorDiary }),
  [...directorDetails, ...twoFrench]
);
assert(allSpots.length === 3, "the board publishes at most three spots");
assert(
  allSpots.map((spot) => spot.kind).join(",") === "decade,language,director",
  "blind spots follow the decade, language, director priority"
);
pass("blind spot priority and cap are enforced");

console.log("\nFix matching");

const decade = decadeSpots[0];
const watchlistDecade = [
  film("paris-texas", 1984, { name: "Paris, Texas" }),
];
const decadeWithFix = attachBlindSpotFixes([decade], {
  watchlist: watchlistDecade,
  canon: [],
})[0];
assert(decadeWithFix.fix !== null, "missing decade gets a watchlist fix");
assert(decadeWithFix.fix.source === "watchlist", "decade fix comes from the watchlist");
assert(decadeWithFix.fix.title === "Paris, Texas", "decade fix uses the real film");
assert(decadeWithFix.fix.note === "On your watchlist.", "decade fix explains its source");
pass("decade fix matches the watchlist by year");

const canonDecade = [
  {
    slug: "the-400-blows",
    title: "The 400 Blows",
    year: 1959,
    posterUrl: null,
    memberCount: 6,
    scannedCount: 24,
    averageCircleRating: 4.2,
  },
];
const queuedDecade = attachBlindSpotFixes(
  [
    {
      ...decade,
      target: "1950s",
      fallbackHref: "https://letterboxd.com/films/decade/1950s/",
    },
  ],
  {
    watchlist: [film("the-400-blows", null, { name: "The 400 Blows" })],
    canon: canonDecade,
  }
)[0];
assert(queuedDecade.fix !== null, "canon decade fix is attached");
assert(
  queuedDecade.fix.source === "watchlist",
  "a canon film already on the watchlist is reported as queued"
);
assert(
  queuedDecade.fix.note === "Already queued on your watchlist.",
  "queued canon fix says so"
);
pass("canon films already on the watchlist are not double-counted");

const languageSpot = languageSpots[0];
const watchlistDetails = new Map([
  [
    "breathless",
    detail("breathless", {
      title: "Breathless",
      year: 1960,
      languages: ["French"],
      directors: ["Jean-Luc Godard"],
    }),
  ],
]);
const canonDetails = new Map([
  [
    "the-400-blows",
    detail("the-400-blows", {
      title: "The 400 Blows",
      year: 1959,
      languages: ["French"],
      directors: ["François Truffaut"],
    }),
  ],
]);
const languageWithFix = attachBlindSpotFixes([languageSpot], {
  watchlist: [film("breathless", 1960, { name: "Breathless" })],
  canon: canonDecade,
  watchlistDetails,
  canonDetails,
})[0];
assert(languageWithFix.fix !== null, "language spot gets a fix");
assert(
  languageWithFix.fix.source === "watchlist",
  "watchlist wins over canon for language fixes"
);
assert(
  languageWithFix.fix.note.includes("French"),
  "language fix names the language"
);
pass("language fix prefers the watchlist and names the language");

const canonLanguage = attachBlindSpotFixes([languageSpot], {
  watchlist: [],
  canon: canonDecade,
  watchlistDetails: new Map(),
  canonDetails,
})[0];
assert(canonLanguage.fix !== null, "language spot gets a canon fix");
assert(canonLanguage.fix.source === "circle", "canon fix is labelled as circle");
assert(
  canonLanguage.fix.note.includes("Seen by 6 of 24 scanned diaries"),
  "canon fix carries its real circle count"
);
pass("language fix falls back to the circle canon");

const directorSpot = directorSpots[0];
const watchlistDirectorDetails = new Map([
  [
    "dune",
    detail("dune", {
      title: "Dune",
      year: 2021,
      genres: ["Science Fiction"],
      directors: ["Denis Villeneuve"],
    }),
  ],
]);
const directorWithFix = attachBlindSpotFixes([directorSpot], {
  watchlist: [film("dune", 2021, { name: "Dune" })],
  canon: [],
  watchlistDetails: watchlistDirectorDetails,
})[0];
assert(directorWithFix.fix !== null, "director spot gets a watchlist fix");
assert(
  directorWithFix.fix.note.includes("another Denis Villeneuve"),
  "director fix names the director"
);
pass("director fix matches metadata by director");

const noFix = attachBlindSpotFixes([languageSpot], {
  watchlist: [],
  canon: [],
})[0];
assert(noFix.fix === null, "no credible fix stays empty");
assert(noFix.fallbackHref !== null, "no-fix card keeps its discovery link");
pass("missing fixes are never fabricated");

const noFallback = attachBlindSpotFixes(
  [{ ...languageSpot, target: "", fallbackHref: null }],
  { watchlist: [], canon: [] }
)[0];
assert(noFallback.fix === null, "empty language target has no fix");
assert(noFallback.fallbackHref === null, "empty language target has no link");
pass("language gaps without a target stay honest");

const twoCanon = [
  {
    ...canonDecade[0],
    slug: "canon-low",
    title: "Canon Low",
    averageCircleRating: 3.5,
  },
  {
    ...canonDecade[0],
    slug: "canon-high",
    title: "Canon High",
    averageCircleRating: 4.6,
  },
];
const canonPreferred = attachBlindSpotFixes([languageSpot], {
  watchlist: [],
  canon: twoCanon,
  canonDetails: new Map([
    [
      "canon-low",
      detail("canon-low", {
        title: "Canon Low",
        languages: ["French"],
      }),
    ],
    [
      "canon-high",
      detail("canon-high", {
        title: "Canon High",
        languages: ["French"],
      }),
    ],
  ]),
})[0];
assert(
  canonPreferred.fix?.title === "Canon High",
  "canon fixes prefer the highest circle rating"
);
pass("canon fixes prefer the highest average circle rating");

console.log("\nAll map insight tests passed.");
