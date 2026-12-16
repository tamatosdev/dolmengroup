export type SanityImage = { src: string; width: number; height: number };
export type PhotoWithAlt = { image: SanityImage; alt: string };

/**
 * GROQ for an image field. With `maxWidth`, Sanity shrinks it and converts it to
 * WebP; without, the original file is used (for logos). Null when there is no image.
 */
export function imageQuery(field: string, maxWidth?: number): string {
  const params = maxWidth ? ` + "?w=${maxWidth}&fit=max&fm=webp&q=85"` : "";
  return `select(defined(${field}.asset) => {
    "src": ${field}.asset->url${params},
    "width": ${field}.asset->metadata.dimensions.width,
    "height": ${field}.asset->metadata.dimensions.height
  })`;
}

/** GROQ for an image field that has a text description. */
export function photoQuery(field: string, maxWidth: number): string {
  return `select(defined(${field}.asset) => { "image": ${imageQuery(field, maxWidth)}, "alt": ${field}.alt })`;
}
