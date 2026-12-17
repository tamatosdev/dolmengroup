/**
 * Copies content that was hardcoded in the site into Sanity.
 * Safe to re-run: content already in Sanity is never changed; only missing fields are added.
 * Run from the studio folder: npm run seed
 */
import { createReadStream } from "node:fs";
import path from "node:path";
import { getCliClient } from "sanity/cli";
import { documents } from "./content";
import type { AssetFile, SeedDocument } from "./content-helpers";
import { prepare } from "./prepare";

const client = getCliClient({ apiVersion: "2025-02-19" });
const assets = path.resolve(process.cwd(), "../assets");

const uploads = new Map<string, Promise<string>>();

/** Uploads each file once, even when several pages use it. */
function upload({ _assetType, _assetFile }: AssetFile): Promise<string> {
  const known = uploads.get(_assetFile);
  if (known) return known;
  const stream = createReadStream(path.join(assets, _assetFile));
  const result = client.assets
    .upload(_assetType, stream, { filename: path.basename(_assetFile) })
    .then((asset) => asset._id);
  uploads.set(_assetFile, result);
  return result;
}

/**
 * Fields added to the site after the first seed. Where a document in Sanity has
 * none yet (published version or open draft), they are filled from content.ts.
 * Other fields are never touched, so content the client removed stays removed.
 */
const ADDED_LATER = ["formFields"];

async function addMissingFields(document: SeedDocument, existing: (SeedDocument | null | undefined)[]) {
  const missing = ADDED_LATER.filter(
    (field) => field in document && existing.some((version) => version && !(field in version)),
  );
  if (missing.length === 0) {
    console.log(`Skipped, already in Sanity: ${document._id}`);
    return;
  }
  const fields = (await prepare(Object.fromEntries(missing.map((field) => [field, document[field]])), upload)) as object;
  for (const version of existing) {
    if (version) await client.patch(version._id).setIfMissing(fields).commit();
  }
  console.log(`Added ${missing.join(", ")} to: ${document._id}`);
}

async function seed() {
  for (const document of documents) {
    const existing = await client.getDocuments([document._id, `drafts.${document._id}`]);
    if (existing.some(Boolean)) {
      await addMissingFields(document, existing);
      continue;
    }
    console.log(`Uploading: ${document._id} ...`);
    await client.createIfNotExists((await prepare(document, upload)) as SeedDocument);
    console.log(`Added: ${document._id}`);
  }
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
