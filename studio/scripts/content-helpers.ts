/** Stands for a file in the assets folder; seed.ts uploads it. */
export type AssetFile = { _assetType: "image" | "file"; _assetFile: string; alt?: string };

export type SeedDocument = { _id: string; _type: string; [field: string]: unknown };

export const image = (file: string, alt?: string): AssetFile => ({ _assetType: "image", _assetFile: file, alt });
export const video = (file: string): AssetFile => ({ _assetType: "file", _assetFile: file });
