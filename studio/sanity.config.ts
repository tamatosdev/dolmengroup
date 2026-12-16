import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes, singletons } from "./schemaTypes";

const singletonTypes = new Set<string>(singletons.map((type) => type.name));
const singletonActions = new Set(["publish", "discardChanges", "restore"]);

export default defineConfig({
  name: "default",
  title: "Dolmen Group",
  projectId: "b7x28zi8",
  dataset: "production",
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Website")
          .items([
            S.documentTypeListItem("latestUpdate"),
            S.divider(),
            ...singletons.map(({ name, title }) =>
              S.listItem()
                .id(name)
                .title(title ?? name)
                .child(S.document().schemaType(name).documentId(name)),
            ),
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
