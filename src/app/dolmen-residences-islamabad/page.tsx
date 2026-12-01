import type { Metadata } from "next";
import heroImage from "../../../assets/Dolmen Residencies Islamabad/web/hero.jpg";
import heroMobileImage from "../../../assets/Dolmen Residencies Islamabad/web/hero-mobile.jpg";
import tallImage from "../../../assets/Dolmen Residencies Islamabad/web/intro-tall.jpg";
import wideImage from "../../../assets/Dolmen Residencies Islamabad/web/intro-wide.jpg";
import gallery1 from "../../../assets/Dolmen Residencies Islamabad/web/slider/Grand Entrance Lobby.jpg";
import gallery2 from "../../../assets/Dolmen Residencies Islamabad/web/slider/Spacious Bedrooms.jpg";
import gallery3 from "../../../assets/Dolmen Residencies Islamabad/web/slider/Residents Cafe Lounge.jpg";
import gallery4 from "../../../assets/Dolmen Residencies Islamabad/web/slider/Elevated Terrace Garden.jpg";
import gallery5 from "../../../assets/Dolmen Residencies Islamabad/web/slider/Curated Public Spaces.jpg";
import gallery6 from "../../../assets/Dolmen Residencies Islamabad/web/slider/Steps Turn into Memories.jpg";
import ProjectGallery from "../project-gallery";
import ProjectHero from "../project-hero";
import ProjectIntro from "../project-intro";
import ProjectStats from "../project-stats";
import ScrollReveal from "../scroll-reveal";
import SiteFooter from "../site-footer";
import SiteHeader from "../site-header";

const description =
  "A contemporary residential sanctuary blending lush green landscapes with modern urban living. Experience Islamabad’s finest balance of comfort, community and architectural elegance.";

export const metadata: Metadata = {
  title: "Dolmen Residences Islamabad | Dolmen Group",
  description,
};

export default function DolmenResidencesIslamabadPage() {
  return (
    <div className="site-shell" id="top">
      <SiteHeader />
      <ProjectHero
        category="Community"
        titleLines={["Dolmen Residences", "Islamabad"]}
        description={description}
        image={heroImage}
        mobileImage={heroMobileImage}
        // Keep the tower tops in view below the header on wide screens.
        imageFocus="50% 0%"
        // Lighter shadow at the bottom right, so the people standing there show.
        lightShadeRight
        // Light overlay over the whole banner, like the other project heroes.
        tinted
        // Darker overlay so the text reads clearly over the bright photo.
        strongShade
        // Phones: crop only the bottom, so the tower tops stay below the header.
        mobileImageFocus="50% 0%"
      />
      <ProjectIntro
        titleLines={["Elevated Urban Living", "in"]}
        highlight="Islamabad"
        paragraphs={[
          "The Residences at Dolmen City Islamabad offer a premium gated lifestyle, with the residential towers masterfully arranged in elegant architectural rings around a grand central park. This innovative layout balances a private sanctuary with vibrant community living, ensuring every modern apartment enjoys sweeping vistas of a vast, open green heart.",
          "This beautifully landscaped private central park brings natural serenity into everyday urban life. Integrated pathways, soothing water features, amphitheatre style and casual seating spaces transform this elevated oasis into a premier destination for relaxation, social connection and wellness.",
          "Ensuring absolute peace of mind, the entire neighbourhood is embedded within a highly safe and secure environment. It is a carefree haven where families can freely explore expansive parklands, seamlessly blending modern design, nature and top-tier safety.",
        ]}
        cta={{ label: "Visit Website", href: "https://dci.com.pk/" }}
        wideImage={{ src: wideImage, alt: "Living room in an apartment at Dolmen Residences Islamabad" }}
        tallImage={{ src: tallImage, alt: "Residential towers around the central park at Dolmen Residences Islamabad" }}
      />
      <ProjectStats
        label="Dolmen Residences Islamabad at a glance"
        stats={[
          {
            value: "350,000+",
            title: "Sq. Ft. of Private Central Parks",
            text: "Expansive landscaped gardens, fountains and scenic walking trails reserved exclusively for residents.",
          },
          {
            value: "4 Apartment Floor",
            title: "All Corner Residential Layouts",
            text: "Every apartment is designed as a corner unit, maximizing natural daylight, cross-ventilation and uninterrupted panoramic views.",
          },
        ]}
      />
      {/* Slide captions are the image file names. */}
      <ProjectGallery
        titleLead="Modern Living"
        highlight="Redefined"
        slides={[
          { src: gallery1, title: "Grand Entrance Lobby" },
          { src: gallery2, title: "Spacious Bedrooms" },
          { src: gallery3, title: "Residents Café Lounge" },
          { src: gallery4, title: "Elevated Terrace Garden" },
          { src: gallery5, title: "Curated Public Spaces" },
          { src: gallery6, title: "Steps Turn into Memories" },
        ]}
      />
      <SiteFooter />
      <ScrollReveal />
    </div>
  );
}
