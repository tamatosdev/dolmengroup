const QUERY_URL = "https://b7x28zi8.api.sanity.io/v2025-02-19/data/query/production";

/**
 * Reads published content from Sanity. The site is a static export, so this
 * runs during `next build`, not in the visitor's browser. It throws on failure
 * so a Sanity outage stops the build instead of publishing outdated content.
 */
export async function sanityQuery<T>(query: string): Promise<T> {
  const params = new URLSearchParams({ query, perspective: "published" });
  // Next.js keeps fetch results in .next/cache between builds. Headers are part
  // of the cache key, so a per-build value makes every build read fresh content.
  const response = await fetch(`${QUERY_URL}?${params}`, {
    headers: { "x-build-stamp": process.env.BUILD_STAMP ?? "" },
  });
  if (!response.ok) {
    throw new Error(`Sanity query failed (${response.status}): ${await response.text()}`);
  }
  const { result } = (await response.json()) as { result: T };
  return result;
}
