/**
 * Copies content that was hardcoded in the site into Sanity.
 * Safe to re-run: a document that already exists (published or draft) is left alone.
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

async function seed() {
  for (const document of documents) {
    const existing = await client.getDocuments([document._id, `drafts.${document._id}`]);
    if (existing.some(Boolean)) {
      console.log(`Skipped, already in Sanity: ${document._id}`);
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
