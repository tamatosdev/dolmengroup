import type { AssetFile } from "./content-helpers";

/** Uploads the images and videos in a document and gives array items the _key Sanity needs. */
export async function prepare(
  value: unknown,
  upload: (asset: AssetFile) => Promise<string>,
): Promise<unknown> {
  if (Array.isArray(value)) {
    const items = [];
    for (const [index, item] of value.entries()) {
      const prepared = await prepare(item, upload);
      const isObject = typeof prepared === "object" && prepared !== null;
      items.push(isObject ? { _key: `item${index + 1}`, ...prepared } : prepared);
    }
    return items;
  }
  if (typeof value !== "object" || value === null) return value;
  if ("_assetFile" in value) {
    const { _assetType, alt } = value as AssetFile;
    const _ref = await upload(value as AssetFile);
    return { _type: _assetType, asset: { _type: "reference", _ref }, ...(alt ? { alt } : {}) };
  }
  const result: Record<string, unknown> = {};
  for (const [key, field] of Object.entries(value)) result[key] = await prepare(field, upload);
  return result;
}
