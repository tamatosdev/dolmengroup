/**
 * Copies content that was hardcoded in the site into Sanity.
 * Safe to re-run: a document that already exists (published or draft) is left alone.
 * Run from the studio folder: npm run seed
 */
import { createReadStream } from "node:fs";
import path from "node:path";
import { getCliClient } from "sanity/cli";
import { documents, type SeedDocument } from "./content";
import { prepare } from "./prepare";

const client = getCliClient({ apiVersion: "2025-02-19" });
const assets = path.resolve(process.cwd(), "../assets");

async function uploadImage(file: string): Promise<string> {
  const asset = await client.assets.upload("image", createReadStream(path.join(assets, file)), {
    filename: path.basename(file),
  });
  return asset._id;
}

async function seed() {
  for (const document of documents) {
    const existing = await client.getDocuments([document._id, `drafts.${document._id}`]);
    if (existing.some(Boolean)) {
      console.log(`Skipped, already in Sanity: ${document._id}`);
      continue;
    }
    await client.createIfNotExists((await prepare(document, uploadImage)) as SeedDocument);
    console.log(`Added: ${document._id}`);
  }
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
