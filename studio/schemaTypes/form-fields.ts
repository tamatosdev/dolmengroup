import { defineType } from "sanity";
import { line } from "./fields";

const REQUIRED_HINT = "The site adds * after it, because this field must be filled in.";

/** A label above a form field, and the grey example text inside it. */
const field = (name: string, title: string, { required = true, placeholder = true } = {}) => [
  line(`${name}Label`, { title: `${title} — label`, description: required ? REQUIRED_HINT : undefined }),
  ...(placeholder ? [line(`${name}Placeholder`, { title: `${title} — example text inside the box` })] : []),
];

export const contactFormFields = defineType({
  name: "contactFormFields",
  title: "Form fields",
  type: "object",
  fields: [
    ...field("name", "Name"),
    ...field("phone", "Phone"),
    ...field("email", "Email"),
    ...field("enquiry", "Enquiry choice", { required: false, placeholder: false }),
    ...field("message", "Message"),
    line("button", { title: "Button" }),
  ],
});

export const careerFormFields = defineType({
  name: "careerFormFields",
  title: "Form fields",
  type: "object",
  fields: [
    ...field("name", "Name"),
    ...field("phone", "Phone"),
    ...field("email", "Email"),
    ...field("location", "Location", { placeholder: false }),
    ...field("position", "Position", { placeholder: false }),
    ...field("resume", "CV upload", { placeholder: false }),
    line("uploadText", { title: "CV upload — text in the box" }),
    line("uploadHint", { title: "CV upload — small text under it" }),
    ...field("coverLetter", "Cover letter", { required: false }),
    line("button", { title: "Button" }),
  ],
});
