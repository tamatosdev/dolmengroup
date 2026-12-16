import Image from "next/image";
import type { CSSProperties } from "react";
import arrowRight from "../../assets/arrow-right.svg";
import type { BrushHeading, Button, ProjectIntro as ProjectIntroContent } from "../sanity/pages";
import { BrushLine, toBrushLines, toLines } from "./heading";
import SmartLink from "./smart-link";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

function IntroTitle({ heading }: { heading: BrushHeading }) {
  // Phones size the heading by its longest line, so that every line stays whole.
  const longestLine = Math.max(...toLines(heading.text).map((line) => line.length));

  return (
    <h2
      className="project-intro-title"
      id="project-intro-title"
      data-reveal
      style={{ "--intro-title-chars": longestLine } as CSSProperties}
    >
      {toBrushLines(heading).map((line, index) => (
        <span className="project-intro-line" key={index}>
          <BrushLine line={line} />
        </span>
      ))}
    </h2>
  );
}

function IntroCopy({ text, button, className = "" }: { text: string; button?: Button; className?: string }) {
  return (
    <div className={`project-intro-copy${className}`} data-reveal style={delay(120)}>
      {toLines(text).map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {button ? (
        <SmartLink className="project-intro-button" href={button.link}>
          {button.label}
          <Image src={arrowRight} alt="" aria-hidden="true" />
          {button.link.startsWith("http") ? <span className="sr-only"> (opens in a new tab)</span> : null}
        </SmartLink>
      ) : null}
    </div>
  );
}

/** Project page introduction: heading, text and up to two photos, in the layout chosen in Sanity. */
export default function ProjectIntro({ layout, heading, text, button, wideImage, tallImage }: ProjectIntroContent) {
  if (layout === "photoBelow") {
    return (
      <section className="project-split" aria-labelledby="project-intro-title">
        <div className="project-split-head">
          <IntroTitle heading={heading} />
          <IntroCopy text={text} button={button} className=" project-split-copy" />
        </div>

        {wideImage ? (
          <div className="project-split-image" data-reveal="scale">
            <Image src={wideImage.image} alt={wideImage.alt} fill sizes="100vw" />
          </div>
        ) : null}
      </section>
    );
  }

  const textOnly = layout === "textOnly";

  return (
    <section
      className={`project-intro${layout === "photosLeft" ? " is-reversed" : ""}${textOnly ? " is-text-only" : ""}`}
      aria-labelledby="project-intro-title"
    >
      <div className="project-intro-main">
        <IntroTitle heading={heading} />
        <IntroCopy text={text} button={button} />

        {wideImage && !textOnly ? (
          <div className="project-intro-image project-intro-image-wide" data-reveal style={delay(220)}>
            <Image src={wideImage.image} alt={wideImage.alt} fill sizes="(max-width: 768px) 100vw, 52vw" />
          </div>
        ) : null}
      </div>

      {tallImage && !textOnly ? (
        <div className="project-intro-image project-intro-image-tall" data-reveal style={delay(160)}>
          <Image src={tallImage.image} alt={tallImage.alt} fill sizes="(max-width: 768px) 100vw, 40vw" />
        </div>
      ) : null}
    </section>
  );
}
