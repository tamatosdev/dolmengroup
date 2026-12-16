export type SanityImage = { src: string; width: number; height: number };

/**
 * GROQ for an image field. With `maxWidth`, Sanity shrinks and converts it for
 * the browser; without, the original file is used (for logos).
 */
export function imageQuery(field: string, maxWidth?: number): string {
  const params = maxWidth ? ` + "?w=${maxWidth}&fit=max&auto=format&q=85"` : "";
  return `{
    "src": ${field}.asset->url${params},
    "width": ${field}.asset->metadata.dimensions.width,
    "height": ${field}.asset->metadata.dimensions.height
  }`;
}
