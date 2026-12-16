/**
 * Copies the updates that were hardcoded in the site into Sanity.
 * Safe to re-run: an update that already exists (published or draft) is left alone.
 * Run from the studio folder: npm run seed
 */
import { createReadStream } from "node:fs";
import path from "node:path";
import { getCliClient } from "sanity/cli";

const client = getCliClient({ apiVersion: "2025-02-19" });
const assets = path.resolve(process.cwd(), "../assets");

const updates = [
  {
    _id: "latest-update-grove-move-ins",
    file: "The Grove Residency.jpg",
    title: "The Grove Residency - Move ins Started",
    category: "Residency",
    year: "2026",
    description:
      "A new chapter begins at The Grove Residency as residents start moving into their homes. A proud milestone as our vision of elevated living becomes a reality.",
    href: "https://groveresidency.com/",
    order: 1,
  },
  {
    _id: "latest-update-dolmen-auto-show",
    file: "Dolmen Auto Show.jpg",
    title: "Dolmen Auto Show",
    category: "Mall",
    year: "2026",
    description:
      "Experience the world of automobiles at the Dolmen Auto Show, bringing leading car brands together under one roof. Explore the latest models, discover new innovations and get behind the wheel with exclusive...",
    href: "https://dolmenmalls.com/",
    order: 2,
  },
];

async function seed() {
  for (const { file, ...fields } of updates) {
    const existing = await client.getDocuments([fields._id, `drafts.${fields._id}`]);
    if (existing.some(Boolean)) {
      console.log(`Skipped, already in Sanity: ${fields.title}`);
      continue;
    }
    const asset = await client.assets.upload("image", createReadStream(path.join(assets, file)), {
      filename: file,
    });
    await client.createIfNotExists({
      ...fields,
      _type: "latestUpdate",
      image: { _type: "image", asset: { _type: "reference", _ref: asset._id } },
    });
    console.log(`Added: ${fields.title}`);
  }
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
