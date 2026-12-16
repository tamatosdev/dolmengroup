import Image from "next/image";
import type { SanityImage } from "../sanity/image";

export default function FutureMarquee({ image }: { image: SanityImage }) {
  return (
    <section className="footer-image-section" aria-hidden="true">
      <Image
        className="footer-image"
        src={image.src}
        width={image.width}
        height={image.height}
        alt=""
        sizes="100vw"
        priority={false}
      />
    </section>
  );
}
