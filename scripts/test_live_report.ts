import { getProfileReport } from "../lib/services/profileReport";

const username = process.argv[2] || "criterion";

async function main(): Promise<void> {
  const startedAt = Date.now();
  const report = await getProfileReport(username, { forceRefresh: true });
  const elapsed = Date.now() - startedAt;

  const { profile, analytics } = report;
  const circle = analytics.circle;

  console.log(`\nReport for @${username} in ${elapsed}ms`);
  console.log(
    `Library: ${profile.films.length} scraped / ${profile.filmsCount} total · watchlist: ${profile.watchlist.length}`
  );
  console.log(
    `Following: ${profile.following.length} scraped / ${profile.followingCount} total`
  );
  console.log(`Verdict: ${analytics.verdict.headline}`);
  console.log(`Basis: ${analytics.verdict.basis.join(" · ")}`);
  console.log(`Metadata-backed films: ${analytics.genreStats.totalGenreTags} genre tags`);

  if (!circle) {
    console.log("Circle: null");
    return;
  }

  console.log(
    `Circle: sampled ${circle.sampled}, responded ${circle.responded}, total following ${circle.totalFollowing}`
  );
  console.log(
    `Twin: ${
      circle.twin
        ? `@${circle.twin.username} ${Math.round(
            circle.twin.alignment * 100
          )}% over ${circle.twin.sharedCount}`
        : "none"
    }`
  );
  console.log(
    `Opposite: ${
      circle.opposite
        ? `@${circle.opposite.username} ${Math.round(
            circle.opposite.alignment * 100
          )}% over ${circle.opposite.sharedCount}`
        : "none"
    }`
  );
  console.log(`Canon: ${circle.canon.length} films`);
  for (const film of circle.canon.slice(0, 4)) {
    console.log(
      `  - ${film.title} (${film.year ?? "?"}) ${film.memberCount}/${
        film.scannedCount
      }`
    );
  }
  console.log(
    `You: ${circle.you.meanRating?.toFixed(2) ?? "—"}★ / circle: ${
      circle.circleAverages.meanRating?.toFixed(2) ?? "—"
    }★`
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
