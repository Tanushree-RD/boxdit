import { getFollowing, getRSS, type LetterboxdProfile } from "../lib/scraper";
import { getCircleAnalysis } from "../lib/services/circleData";

const username = process.argv[2] || "davidehrlich";

async function main(): Promise<void> {
  console.log(`\nLive circle smoke test for @${username}\n`);

  const [following, rss] = await Promise.all([
    getFollowing(username),
    getRSS(username),
  ]);

  console.log(
    `Following: ${following.following.length} on page 1, ${following.totalFollowing} total`
  );
  console.log(`Diary: ${rss.entries.length} RSS entries`);

  const profile: LetterboxdProfile = {
    username,
    displayName: username,
    avatar: null,
    bio: null,
    followersCount: 0,
    followingCount: following.totalFollowing,
    filmsCount: 0,
    recentActivity: rss.entries,
    films: [],
    watchlist: [],
    followers: [],
    following: following.following,
  };

  const startedAt = Date.now();
  const circle = await getCircleAnalysis(profile);
  const elapsed = Date.now() - startedAt;

  if (!circle) {
    console.log(`\nCircle: null (${elapsed}ms)`);
    return;
  }

  console.log(`\nCircle analysis in ${elapsed}ms`);
  console.log(`Sampled: ${circle.sampled}`);
  console.log(`Responded: ${circle.responded}`);
  console.log(
    `Twin: ${
      circle.twin
        ? `@${circle.twin.username} (${Math.round(
            circle.twin.alignment * 100
          )}% over ${circle.twin.sharedCount})`
        : "none"
    }`
  );
  console.log(
    `Closest overlap: ${
      circle.closestOverlap
        ? `@${circle.closestOverlap.username} (${circle.closestOverlap.sharedCount} shared)`
        : "none"
    }`
  );
  console.log(
    `Opposite: ${
      circle.opposite
        ? `@${circle.opposite.username} (${Math.round(
            circle.opposite.alignment * 100
          )}%)`
        : "none"
    }`
  );
  console.log(`Canon: ${circle.canon.length} films`);
  for (const film of circle.canon.slice(0, 5)) {
    console.log(
      `  - ${film.title} (${film.year ?? "?"}) · ${film.memberCount}/${
        film.scannedCount
      } · ${film.averageCircleRating?.toFixed(2) ?? "—"}★`
    );
  }
  console.log(
    `You: ${circle.you.meanRating?.toFixed(2) ?? "—"}★ · ${
      circle.you.ratedCount
    } rated`
  );
  console.log(
    `Circle: ${circle.circleAverages.meanRating?.toFixed(2) ?? "—"}★ · ${
      circle.circleAverages.comparableMembers
    } comparable`
  );
  console.log(
    `Rank: ${
      circle.yourRank
        ? `${circle.yourRank.label} (${circle.yourRank.position}/${circle.yourRank.of})`
        : "not published"
    }`
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
