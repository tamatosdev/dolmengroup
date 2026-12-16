import { defineField, defineType } from "sanity";
import { choice, copy, headingLines, imageField, line, linkField, switchField } from "./fields";

const IMAGE_FOCUS = [
  { title: "Middle", value: "center" },
  { title: "Top", value: "top" },
  { title: "Bottom", value: "bottom" },
  { title: "Left side", value: "left" },
  { title: "Right side", value: "right" },
];

const FOCUS_HINT = "Screens have different shapes, so photo edges get cut. Choose the part that must stay visible.";

/** A heading with one word or phrase underlined by the brush stroke. */
export const brushHeading = defineType({
  name: "brushHeading",
  title: "Heading",
  type: "object",
  fields: [
    headingLines("text"),
    defineField({
      name: "highlight",
      title: "Underlined words",
      type: "string",
      description: "Copy these words exactly from the heading. Leave empty for no underline.",
      validation: (rule) =>
        rule.custom((highlight, { parent }) => {
          const { text = "" } = (parent ?? {}) as { text?: string };
          const onOneLine = text.split("\n").some((part) => part.includes(highlight ?? ""));
          return onOneLine || "These words must appear in the heading, on one line";
        }),
    }),
  ],
});

export const button = defineType({
  name: "button",
  title: "Button",
  type: "object",
  fields: [line("label"), linkField()],
});

export const stat = defineType({
  name: "stat",
  title: "Figure",
  type: "object",
  fields: [
    line("value", { title: "Number", description: "For example 35+ or 2M+." }),
    line("title"),
    copy("text"),
  ],
  preview: { select: { title: "value", subtitle: "title" } },
});

/** Full-screen photo with a title, at the top of the project pages and the career page. */
export const pageHero = defineType({
  name: "pageHero",
  title: "Top of the page",
  type: "object",
  fieldsets: [
    { name: "photo", title: "Photo position and shade", options: { collapsible: true, collapsed: true } },
  ],
  fields: [
    line("category", { title: "Small label above the title" }),
    headingLines("heading", { title: "Title" }),
    copy("text", { title: "Text beside the title" }),
    imageField({ title: "Photo for computers", description: "Landscape, at least 1920px wide." }),
    imageField({
      name: "mobileImage",
      title: "Photo for phones",
      description: "Tall, about 1080 × 2400px. Without it, phones show the computer photo.",
      required: false,
    }),
    { ...choice("imageFocus", "Keep visible on computers", IMAGE_FOCUS, FOCUS_HINT), fieldset: "photo" },
    { ...choice("mobileImageFocus", "Keep visible on phones", IMAGE_FOCUS), fieldset: "photo" },
    { ...switchField("tinted", "Darken the photo slightly"), fieldset: "photo" },
    { ...switchField("strongShade", "Darken behind the text", "For busy photos where the text is hard to read."), fieldset: "photo" },
    { ...switchField("lightShadeRight", "Keep the bottom right corner lighter"), fieldset: "photo" },
  ],
});

export const seo = defineType({
  name: "seo",
  title: "Google search result",
  type: "object",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.max(60).warning("Google may cut titles longer than 60 characters"),
    }),
    defineField({
      name: "description",
      type: "text",
      rows: 3,
      validation: (rule) => rule.max(200).warning("Google usually cuts descriptions longer than about 160 characters"),
    }),
  ],
});
