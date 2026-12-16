import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./schemaTypes";

export default defineConfig({
  name: "default",
  title: "Dolmen Group",
  projectId: "b7x28zi8",
  dataset: "production",
  plugins: [structureTool()],
  schema: { types: schemaTypes },
});
