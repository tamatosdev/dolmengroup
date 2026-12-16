"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import arrowRight from "../../assets/arrow-right.svg";
import type { HomeCareers } from "../sanity/pages";
import { BrushText } from "./heading";
import SmartLink from "./smart-link";

/** One photo per corner of the card, around the centred copy. */
const CORNERS = ["tl", "tr", "bl", "br"];

export default function ContactSection({ heading, text, button, background, photos }: HomeCareers) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(section);
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="contact-section" id="careers" aria-labelledby="careers-title">
      <div className={`contact-section-inner${isVisible ? " is-visible" : ""}`}>
        <Image className="contact-section-background" src={background} alt="" fill aria-hidden="true" />

        {photos.slice(0, CORNERS.length).map(({ image, alt }, index) => (
          <figure key={CORNERS[index]} className={`contact-photo contact-photo-${CORNERS[index]}`}>
            <Image src={image} alt={alt} sizes="(max-width: 768px) 34vw, 20vw" />
          </figure>
        ))}

        <div className="contact-section-content">
          <h2 id="careers-title">
            <BrushText heading={{ text: heading }} />
          </h2>
          <p>{text}</p>
          <SmartLink className="contact-section-button" href={button.link}>
            {button.label}
            <Image src={arrowRight} alt="" aria-hidden="true" />
          </SmartLink>
        </div>
      </div>
    </section>
  );
}
