import { buildCircleAnalysis } from "../lib/insights/circle.ts";
import { normalizeSlug } from "../lib/movie.ts";

function assert(condition, message) {
  if (!condition) {
    console.error(`❌ ASSERTION FAILED: ${message}`);
    process.exit(1);
  }
  console.log(`✅ PASS: ${message}`);
}

console.log("\nNormalizing RSS links");

assert(
  normalizeSlug("https://letterboxd.com/film/the-holy-boy/") === "the-holy-boy",
  "bare film URLs normalize to the slug"
);
assert(
  normalizeSlug("https://letterboxd.com/davidehrlich/film/the-holy-boy/") ===
    "the-holy-boy",
  "member diary URLs normalize to the film slug"
);
assert(
  normalizeSlug(
    "https://letterboxd.com/davidehrlich/film/all-of-a-sudden-2026/1/"
  ) === "all-of-a-sudden-2026",
  "review URLs drop the viewing index"
);
assert(normalizeSlug("the-holy-boy") === "the-holy-boy", "bare slugs stay intact");
assert(
  normalizeSlug(
    "https://letterboxd.com/criterion/list/december-2026-leaving-soon-criterion-channel/"
  ) === "",
  "list URLs are not treated as films"
);
assert(
  normalizeSlug("https://letterboxd.com/davidehrlich/") === "",
  "profile URLs are not treated as films"
);

console.log("\nCircle analysis");

const film = (slug, rating, year = 2000, rewatch = false) => ({
  slug,
  title: slug,
  year,
  posterUrl: null,
  rating,
  rewatch,
  watchedDate: null,
});

const member = (username, entries) => ({
  username,
  displayName: username,
  avatar: null,
  status: entries.length > 0 ? "ok" : "empty",
  entries,
});

const userRatings = [5, 4, 3.5, 4, 2.5, 5, 3, 4, 3.5, 2];
const userEntries = userRatings.map((rating, index) =>
  film(`user-${index}`, rating, 1990 + index)
);

const twinEntries = userEntries.map((entry, index) =>
  film(entry.slug, userRatings[index], entry.year)
);
const oppositeEntries = userEntries.map((entry, index) =>
  film(entry.slug, 6 - userRatings[index], entry.year)
);

const smallEntries = [
  film("user-0", 5),
  film("user-1", 4),
  film("user-2", 3.5),
  film("user-3", 4),
];

const canon1 = member("canon-one", [
  film("user-0", 4),
  film("seen-1", 4),
  film("canon-a", 4.5),
  film("canon-c", 4),
]);
const canon2 = member("canon-two", [
  film("user-0", 4.5),
  film("seen-1", 3.5),
  film("canon-a", 4),
  film("canon-c", 3),
]);
const canon3 = member("canon-three", [film("user-0", 3), film("canon-c", 2)]);

const members = [
  member("twin", twinEntries),
  member("opposite", oppositeEntries),
  member("small", smallEntries),
  canon1,
  canon2,
  canon3,
  member("empty-diary", []),
];

const analysis = buildCircleAnalysis({
  userEntries,
  userSeenSlugs: userEntries.map((entry) => entry.slug).concat("seen-1"),
  members,
  totalFollowing: 120,
});

assert(analysis !== null, "analysis is returned for a readable circle");
assert(analysis.sampled === 7, "sampled counts every attempted member");
assert(analysis.responded === 7, "empty diaries count as responded");
assert(analysis.twin?.username === "twin", "highest-alignment member is the twin");
assert(analysis.twin?.alignment === 1, "identical ratings align at 100%");
assert(analysis.twin?.sharedCount === 10, "twin shared count is complete");
assert(analysis.opposite?.username === "opposite", "lowest-scoring eligible member is the opposite");
assert(
  analysis.opposite !== null &&
    Math.abs(analysis.opposite.alignment - 0.525) < 1e-9,
  "opposite alignment reflects the real rating gap"
);
assert(analysis.closestOverlap === null, "closest overlap is hidden when a twin exists");

const canonSlugs = analysis.canon.map((filmItem) => filmItem.slug);
assert(canonSlugs[0] === "canon-c", "canon ranks by member count first");
assert(canonSlugs.includes("canon-a"), "two-member canon film is included");
assert(!canonSlugs.includes("seen-1"), "films in the user's library are excluded");
assert(!canonSlugs.includes("canon-b"), "one-member film is not canon");
assert(
  analysis.canon.find((filmItem) => filmItem.slug === "canon-c")?.memberCount === 3,
  "canon member count is distinct-member count"
);
assert(
  analysis.canon.find((filmItem) => filmItem.slug === "canon-c")?.scannedCount === 7,
  "canon carries the scanned denominator"
);

assert(analysis.you.meanRating !== null, "user mean is computed");
assert(analysis.circleAverages.comparableMembers === 5, "members with 3+ rated entries are comparable");
assert(analysis.yourRank !== null, "rank is published with 5+ comparable members");
assert(analysis.yourRank?.position === 4, "rank counts more generous members");
assert(analysis.yourRank?.of === 6, "rank denominator includes the user");

const fallback = buildCircleAnalysis({
  userEntries: [film("a", 4), film("b", 3), film("c", 5)],
  userSeenSlugs: ["a", "b", "c"],
  members: [member("only-two", [film("a", 4), film("b", 3)])],
  totalFollowing: 1,
});
assert(fallback !== null, "small circle still returns analysis");
assert(fallback.twin === null, "two shared ratings never produce a twin");
assert(fallback.closestOverlap?.username === "only-two", "closest overlap is surfaced instead");
assert(fallback.closestOverlap?.sharedCount === 2, "closest overlap reports the real overlap");

const failed = buildCircleAnalysis({
  userEntries,
  userSeenSlugs: [],
  members: [
    { ...member("broken", []), status: "error" },
    { ...member("broken-two", []), status: "error" },
  ],
  totalFollowing: 2,
});
assert(failed === null, "all-error circle returns null instead of fake data");

const nearIdentical = buildCircleAnalysis({
  userEntries,
  userSeenSlugs: [],
  members: [
    member("twin", twinEntries),
    member(
      "almost-twin",
      userEntries.map((entry, index) =>
        film(
          entry.slug,
          userRatings[index] === 5 ? 4.5 : userRatings[index],
          entry.year
        )
      )
    ),
  ],
  totalFollowing: 2,
});
assert(nearIdentical !== null, "near-identical circle analysis is valid");
assert(
  nearIdentical.opposite === null,
  "a near-identical member is not presented as the opposite"
);

const noRank = buildCircleAnalysis({
  userEntries,
  userSeenSlugs: [],
  members: [member("twin", twinEntries), member("other", smallEntries)],
  totalFollowing: 2,
});
assert(noRank !== null, "small circle analysis is valid");
assert(noRank.yourRank === null, "rank is withheld below 5 comparable members");

console.log("\nAll circle insight tests passed.");
