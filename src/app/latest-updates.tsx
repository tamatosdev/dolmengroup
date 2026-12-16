import Image from "next/image";
import { imageQuery, type SanityImage } from "../sanity/image";
import { sanityQuery } from "../sanity/query";
import arrowRight from "../../assets/arrow-right.svg";
import type { BrushHeading } from "../sanity/pages";
import { BrushText } from "./heading";

type Update = {
  id: string;
  image: SanityImage;
  category: string;
  year: string;
  title: string;
  description: string;
  /** External site the "Learn More" button opens (in a new tab). */
  href: string;
};

const updatesQuery = `*[_type == "latestUpdate" && defined(image.asset)] | order(order asc, _createdAt desc) {
  "id": _id,
  title,
  category,
  year,
  description,
  href,
  "image": ${imageQuery("image", 1400)}
}`;

export default async function LatestUpdates({ heading }: { heading: BrushHeading }) {
  const updates = await sanityQuery<Update[]>(updatesQuery);
  if (updates.length === 0) return null;

  return (
    <section className="latest-updates" id="updates" aria-labelledby="latest-updates-title">
      <h2 id="latest-updates-title">
        <BrushText heading={heading} mark="home" />
      </h2>

      <div
        className="latest-updates-grid"
        style={{ "--updates-count": Math.min(updates.length, 3) } as React.CSSProperties}
      >
        {updates.map((update) => (
          <article className="latest-update-card" key={update.id}>
            <div className="latest-update-media">
              <Image className="latest-update-image" src={update.image} alt={update.title} />
            </div>
            <div className="latest-update-meta">
              <span>{update.category}</span>
              <span>{update.year}</span>
            </div>
            <h3>{update.title}</h3>
            <p>{update.description}</p>
            <a href={update.href} target="_blank" rel="noopener noreferrer">
              Learn More
              <Image src={arrowRight} alt="" aria-hidden="true" />
              <span className="sr-only"> about {update.title} (opens in a new tab)</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
