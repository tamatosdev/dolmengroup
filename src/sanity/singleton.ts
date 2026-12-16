import { sanityQuery } from "./query";

/** Reads a document the site cannot be built without. */
export async function singleton<T>(id: string, fields: string): Promise<T> {
  const document = await sanityQuery<T | null>(`*[_id == "${id}"][0]{${fields}}`);
  if (!document) {
    throw new Error(`"${id}" is not published in Sanity. Run "npm run seed" in the studio folder.`);
  }
  return document;
}
