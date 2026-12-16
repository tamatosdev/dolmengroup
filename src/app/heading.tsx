import Image from "next/image";
import { Fragment } from "react";
import brush from "../../assets/brush.svg";
import type { BrushHeading } from "../sanity/pages";

/** Non-empty lines of a text field: heading lines, or the paragraphs of body text. */
export const toLines = (text: string) =>
  text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

type Line = { before: string; highlight?: string; after: string };

/** Splits a heading into lines; the last line with the highlighted words carries the highlight. */
export function toBrushLines({ text, highlight }: BrushHeading): Line[] {
  const lines = toLines(text);
  const target = highlight ? lines.findLastIndex((line) => line.includes(highlight)) : -1;
  return lines.map((line, index) => {
    if (!highlight || index !== target) return { before: line, after: "" };
    const start = line.lastIndexOf(highlight);
    return { before: line.slice(0, start), highlight, after: line.slice(start + highlight.length) };
  });
}

/**
 * How the highlight looks: "inner" (inner pages) and "home" draw the brush stroke;
 * "color" only wraps the words in a span, for headings that colour it.
 */
type MarkStyle = { mark?: "inner" | "home" | "color" };

/** One heading line, with the brush stroke under its highlight. */
export function BrushLine({ line, mark = "inner" }: MarkStyle & { line: Line }) {
  return (
    <>
      {line.before}
      {line.highlight ? (
        <span className={mark === "inner" ? "project-intro-highlight" : undefined}>
          {line.highlight}
          {mark === "color" ? null : (
            <Image
              className="title-brush"
              src={brush}
              alt=""
              aria-hidden="true"
              style={mark === "home" ? { width: "100%", height: "14px" } : undefined}
            />
          )}
        </span>
      ) : null}
      {line.after}
    </>
  );
}

/** Heading text with line breaks and the brush stroke. */
export function BrushText({ heading, mark }: MarkStyle & { heading: BrushHeading }) {
  return toBrushLines(heading).map((line, index) => (
    <Fragment key={index}>
      {index > 0 ? (
        <>
          {" "}
          <br />
        </>
      ) : null}
      <BrushLine line={line} mark={mark} />
    </Fragment>
  ));
}
