import { defineArrayMember, defineField, defineType } from "sanity";
import { imageField, linkField } from "./fields";

const label = defineField({
  name: "label",
  type: "string",
  description: "Shown in capitals in the menu bar.",
  validation: (rule) => rule.required(),
});

const cards = defineField({
  name: "cards",
  type: "array",
  of: [defineArrayMember({ type: "menuCard" })],
  validation: (rule) => rule.required().min(1),
});

export const menuCard = defineType({
  name: "menuCard",
  title: "Card",
  type: "object",
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    imageField(),
    linkField(),
  ],
  preview: { select: { title: "title", subtitle: "link", media: "image" } },
});

export const menuCards = defineType({
  name: "menuCards",
  title: "Dropdown with cards",
  type: "object",
  fields: [label, cards],
  preview: { select: { title: "label" }, prepare: ({ title }) => ({ title, subtitle: "Dropdown with cards" }) },
});

export const menuTabs = defineType({
  name: "menuTabs",
  title: "Dropdown with tabs",
  type: "object",
  fields: [
    label,
    defineField({
      name: "tabs",
      type: "array",
      of: [
        defineArrayMember({
          name: "menuTab",
          title: "Tab",
          type: "object",
          fields: [
            defineField({ name: "label", type: "string", validation: (rule) => rule.required() }),
            cards,
          ],
          preview: { select: { title: "label" } },
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: { select: { title: "label" }, prepare: ({ title }) => ({ title, subtitle: "Dropdown with tabs" }) },
});

export const navigation = defineType({
  name: "navigation",
  title: "Menu",
  type: "document",
  fields: [
    defineField({
      name: "items",
      title: "Menu items",
      type: "array",
      description: "Drag to change the order. About six short items fit on one line.",
      of: [
        defineArrayMember({ type: "textLink" }),
        defineArrayMember({ type: "menuCards" }),
        defineArrayMember({ type: "menuTabs" }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: { prepare: () => ({ title: "Menu" }) },
});
