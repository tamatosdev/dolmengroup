import { defineField, defineType } from "sanity";

const LINK = /^(\/|#|https?:\/\/|mailto:|tel:)\S*$/;

type FieldOptions = { name?: string; title?: string; description?: string; required?: boolean };

/** A page on this site (/career/) or a full web address (https://...). */
export function linkField({ name = "link", title = "Link", description, required = true }: FieldOptions = {}) {
  return defineField({
    name,
    title,
    type: "string",
    description: description ?? "A page on this site, like /career/, or a full address starting with https://",
    validation: (rule) => {
      const format = rule.regex(LINK, { name: "link" }).error("Start with / for a page on this site, or with https://");
      return required ? format.required() : format;
    },
  });
}

export function imageField({ name = "image", title = "Image", description, required = true }: FieldOptions = {}) {
  return defineField({
    name,
    title,
    type: "image",
    description,
    options: { accept: "image/jpeg,image/png,image/webp" },
    validation: (rule) => (required ? rule.required().assetRequired() : rule),
  });
}

export const textLink = defineType({
  name: "textLink",
  title: "Link",
  type: "object",
  fields: [
    defineField({ name: "label", type: "string", validation: (rule) => rule.required() }),
    linkField(),
  ],
  preview: { select: { title: "label", subtitle: "link" } },
});
