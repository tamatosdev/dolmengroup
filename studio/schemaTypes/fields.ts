import { defineArrayMember, defineField, defineType, type StringRule } from "sanity";

const LINK = /^(\/|#|https?:\/\/|mailto:|tel:)\S*$/;

type FieldOptions = { name?: string; title?: string; description?: string; required?: boolean };

const requiredIf = (required: boolean) => (rule: StringRule) => (required ? rule.required() : rule);

/** One line of text. */
export const line = (name: string, { title, description, required = true }: FieldOptions = {}) =>
  defineField({ name, title, type: "string", description, validation: requiredIf(required) });

/** A heading without an underlined word. Each line the client types is a line on the site. */
export const headingLines = (name: string, { title = "Heading", description, required = true }: FieldOptions = {}) =>
  defineField({
    name,
    title,
    type: "text",
    rows: 2,
    description: description ?? "Press Enter where the heading should start a new line.",
    validation: requiredIf(required),
  });

/** Body text. Each line the client types is a paragraph. */
export const copy = (name: string, { title, description, required = true }: FieldOptions = {}) =>
  defineField({ name, title, type: "text", rows: 5, description, validation: requiredIf(required) });

export const switchField = (name: string, title: string, description?: string) =>
  defineField({ name, title, type: "boolean", description, options: { layout: "checkbox" } });

/** A fixed list of choices. The values are mapped to styles in the site code. */
export const choice = (name: string, title: string, list: { title: string; value: string }[], description?: string) =>
  defineField({ name, title, type: "string", description, options: { list } });

export const requiredObject = (name: string, title: string, type: string) =>
  defineField({ name, title, type, validation: (rule) => rule.required() });

/** A list of objects that needs at least one item. */
export const list = (name: string, title: string, type: string, description?: string) =>
  defineField({
    name,
    title,
    type: "array",
    description,
    of: [defineArrayMember({ type })],
    validation: (rule) => rule.required().min(1),
  });

/** Choices shown in a form on the site. */
export const formOptions = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "array",
    description: "The first one is selected when the page opens.",
    of: [defineArrayMember({ type: "string" })],
    validation: (rule) => rule.required().min(1).unique(),
  });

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

/** `alt: true` adds a text description, for photos that are content rather than background. */
export function imageField({
  name = "image",
  title = "Image",
  description,
  required = true,
  alt = false,
}: FieldOptions & { alt?: boolean } = {}) {
  return defineField({
    name,
    title,
    type: "image",
    description,
    options: { accept: "image/jpeg,image/png,image/webp" },
    fields: alt
      ? [line("alt", { title: "What the photo shows", description: "For Google and for visitors who cannot see it." })]
      : [],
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
