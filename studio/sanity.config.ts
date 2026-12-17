import { defineConfig } from "sanity";
import { structureTool, type StructureBuilder } from "sanity/structure";
import { DolmenIcon } from "./dolmen-icon";
import { pages, schemaTypes, settings } from "./schemaTypes";

const singletonTypes = new Set<string>([...pages, ...settings].map((type) => type.name));
const singletonActions = new Set(["publish", "discardChanges", "restore"]);

const openDirectly = (S: StructureBuilder, types: typeof pages | typeof settings) =>
  types.map(({ name, title }) =>
    S.listItem()
      .id(name)
      .title(title ?? name)
      .child(S.document().schemaType(name).documentId(name)),
  );

export default defineConfig({
  name: "default",
  title: "Dolmen Group",
  icon: DolmenIcon,
  projectId: "b7x28zi8",
  dataset: "production",
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Website")
          .items([
            ...openDirectly(S, pages),
            S.documentTypeListItem("project"),
            S.documentTypeListItem("latestUpdate"),
            S.divider(),
            ...openDirectly(S, settings),
          ]),
    }),
  ],
  schema: { types: schemaTypes },
  // The site cannot be built without these documents, so they cannot be
  // duplicated, unpublished or deleted.
  document: {
    actions: (actions, { schemaType }) =>
      singletonTypes.has(schemaType)
        ? actions.filter(({ action }) => action && singletonActions.has(action))
        : actions,
    newDocumentOptions: (options) =>
      options.filter(({ templateId }) => !singletonTypes.has(templateId)),
  },
});
