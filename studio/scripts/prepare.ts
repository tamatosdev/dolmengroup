/** Uploads the images in a document and gives array items the _key Sanity needs. */
export async function prepare(
  value: unknown,
  uploadImage: (file: string) => Promise<string>,
): Promise<unknown> {
  if (Array.isArray(value)) {
    const items = [];
    for (const [index, item] of value.entries()) {
      const prepared = await prepare(item, uploadImage);
      const isObject = typeof prepared === "object" && prepared !== null;
      items.push(isObject ? { _key: `item${index + 1}`, ...prepared } : prepared);
    }
    return items;
  }
  if (typeof value !== "object" || value === null) return value;
  if ("_imageFile" in value) {
    const _ref = await uploadImage(String(value._imageFile));
    return { _type: "image", asset: { _type: "reference", _ref } };
  }
  const result: Record<string, unknown> = {};
  for (const [key, field] of Object.entries(value)) result[key] = await prepare(field, uploadImage);
  return result;
}
