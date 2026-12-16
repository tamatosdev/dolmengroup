import { defineField, defineType } from "sanity";
import { choice, copy, imageField, line, list, requiredObject, switchField } from "./fields";

/** Addresses already used by other pages or by folders on the server. */
const RESERVED = ["our-group", "career", "contact", "mail", "media", "index", "404", "cgi-bin"];

type Intro = { layout?: string };
const layoutOf = (parent: unknown) => (parent as Intro | undefined)?.layout;

const introPhoto = (name: string, title: string, layouts: string[]) =>
  defineField({
    ...imageField({ name, title, required: false, alt: true }),
    hidden: ({ parent }) => !layouts.includes(layoutOf(parent) ?? ""),
    validation: (rule) =>
      rule.custom((value, { parent }) =>
        layouts.includes(layoutOf(parent) ?? "") && !(value as { asset?: unknown } | undefined)?.asset
          ? "This layout needs the photo"
          : true,
      ),
  });

export const gallerySlide = defineType({
  name: "gallerySlide",
  title: "Photo",
  type: "object",
  fields: [line("title"), imageField()],
  preview: { select: { title: "title", media: "image" } },
});

export const projectIntro = defineType({
  name: "projectIntro",
  title: "Introduction",
  type: "object",
  fields: [
    defineField({
      name: "layout",
      type: "string",
      initialValue: "photosRight",
      options: {
        layout: "radio",
        list: [
          { title: "Two photos, the tall one on the right", value: "photosRight" },
          { title: "Two photos, the tall one on the left", value: "photosLeft" },
          { title: "One wide photo below the text", value: "photoBelow" },
          { title: "Text only", value: "textOnly" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    requiredObject("heading", "Heading", "brushHeading"),
    copy("text", { description: "Press Enter to start a new paragraph." }),
    introPhoto("wideImage", "Wide photo", ["photosRight", "photosLeft", "photoBelow"]),
    introPhoto("tallImage", "Tall photo", ["photosRight", "photosLeft"]),
    defineField({ name: "button", title: "Button (optional)", type: "button", options: { collapsible: true } }),
  ],
});

export const projectGallery = defineType({
  name: "projectGallery",
  title: "Photo gallery",
  type: "object",
  fields: [
    requiredObject("heading", "Heading", "brushHeading"),
    list("slides", "Photos", "gallerySlide"),
    switchField("hideCaption", "Hide the photo titles"),
    choice("phoneFocus", "On phones, keep visible", [
      { title: "Middle of the photo", value: "center" },
      { title: "A little left of the middle", value: "left" },
      { title: "A little right of the middle", value: "right" },
    ]),
  ],
});

export const project = defineType({
  name: "project",
  title: "Project pages",
  type: "document",
  groups: [
    { name: "page", title: "Page", default: true },
    { name: "seo", title: "Google" },
  ],
  fields: [
    { ...line("name", { title: "Project name" }), group: "page" },
    defineField({
      name: "slug",
      title: "Page address",
      type: "slug",
      group: "page",
      description:
        "For example sky-towers gives dolmengroup.com/sky-towers/. After changing it, also update the links in the menu, footer and other pages.",
      options: { source: "name" },
      validation: (rule) =>
        rule.required().custom((slug) => {
          const address = slug?.current ?? "";
          if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(address)) return "Use only small letters, numbers and dashes";
          return !RESERVED.includes(address) || "This address is already used by the website";
        }),
    }),
    { ...requiredObject("hero", "Top of the page", "pageHero"), group: "page" },
    { ...requiredObject("intro", "Introduction", "projectIntro"), group: "page" },
    { ...list("stats", "Figures", "stat", "Two to four look best. Leave empty to hide this part."), group: "page", validation: undefined },
    defineField({
      name: "gallery",
      title: "Photo gallery (optional)",
      type: "projectGallery",
      group: "page",
      options: { collapsible: true },
    }),
    defineField({
      name: "seo",
      title: "Google search result",
      type: "seo",
      group: "seo",
      description: "Optional. Without it, the project name and the text at the top of the page are used.",
    }),
  ],
  orderings: [{ title: "Name", name: "name", by: [{ field: "name", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "slug.current", media: "hero.image" } },
});
