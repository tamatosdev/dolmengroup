import type { Metadata } from "next";
import heroImage from "../../../assets/Dolmen City Islamabad page/web/hero-updated-2.jpg";
import heroMobileImage from "../../../assets/Dolmen City Islamabad page/web/hero-mobile-updated.jpg";
import tallImage from "../../../assets/Dolmen City Islamabad page/web/intro-tall.jpg";
import wideImage from "../../../assets/Dolmen City Islamabad page/web/intro-wide.jpg";
import gallery1 from "../../../assets/Dolmen City Islamabad page/web/slider/Ultimate Shopping Destination.jpg";
import gallery2 from "../../../assets/Dolmen City Islamabad page/web/slider/Modern Living Redefined.jpg";
import gallery3 from "../../../assets/Dolmen City Islamabad page/web/slider/Open-Air Boulevard.jpg";
import gallery4 from "../../../assets/Dolmen City Islamabad page/web/slider/Premium Corporate Offices.jpg";
import gallery5 from "../../../assets/Dolmen City Islamabad page/web/slider/Private Recreational Club.jpg";
import gallery6 from "../../../assets/Dolmen City Islamabad page/web/slider/Community Mosque.jpg";
import ProjectGallery from "../project-gallery";
import ProjectHero from "../project-hero";
import ProjectIntro from "../project-intro";
import ProjectStats from "../project-stats";
import ScrollReveal from "../scroll-reveal";
import SiteFooter from "../site-footer";
import SiteHeader from "../site-header";

const description =
  "Envisioned for the capital, Dolmen City Islamabad integrates retail, workspace and modern living in a single connected landmark.";

export const metadata: Metadata = {
  title: "Dolmen City Islamabad | Dolmen Group",
  description,
};

export default function DolmenCityIslamabadPage() {
  return (
    <div className="site-shell" id="top">
      <SiteHeader />
      <ProjectHero
        category="Residence"
        titleLines={["Dolmen City", "Islamabad"]}
        description={description}
        image={heroImage}
        mobileImage={heroMobileImage}
        // Darker overlay so the text reads clearly over the busy aerial photo.
        strongShade
        // Wide screens: keep the top edge, so the client's offices (top left) stay in
        // view under the header, while the mosque and river at the bottom still show.
        imageFocus="50% 0%"
      />
      <ProjectIntro
        titleLines={["Islamabad’s New", "Luxury"]}
        highlight="Standard"
        paragraphs={[
          "Discover a sanctuary where architectural brilliance meets natural splendor. Dolmen City Islamabad redefines luxury, establishing a prestigious new standard for sophisticated living in the heart of the capital.",
          "Nestled against a backdrop of breathtaking landscapes, this master-planned development seamlessly blends contemporary innovation with serene beauty. Every detail is meticulously crafted, offering world-class residential towers, corporate spaces and elite retail experiences designed for those who command the extraordinary.",
        ]}
        cta={{ label: "Visit Website", href: "https://dci.com.pk/" }}
        wideImage={{ src: wideImage, alt: "Open-air retail street at Dolmen City Islamabad" }}
        tallImage={{ src: tallImage, alt: "Glass-roofed atrium at Dolmen City Islamabad" }}
      />
      <ProjectStats
        label="Dolmen City Islamabad at a glance"
        stats={[
          {
            value: "2M+",
            title: "Sq. Ft. of Green Landscaping",
            text: "Expansive open green spaces designed to integrate nature with modern lifestyle amenities.",
          },
          {
            value: "130+",
            title: "Acres of Land",
            text: "A sprawling master planned development built to redefine luxury urban living in Islamabad.",
          },
          {
            value: "5KM",
            title: "Walking & Cycling Loop",
            text: "Landscaped outdoor pathways crafted for daily fitness, active lifestyles and green living.",
          },
        ]}
      />
      {/* Slide captions are the image file names. */}
      <ProjectGallery
        titleLead="Inside Islamabad’s New"
        highlight="Landmark"
        slides={[
          { src: gallery1, title: "Ultimate Shopping Destination" },
          { src: gallery2, title: "Modern Living Redefined" },
          { src: gallery3, title: "Open-Air Boulevard" },
          { src: gallery4, title: "Premium Corporate Offices" },
          { src: gallery5, title: "Private Recreational Club" },
          { src: gallery6, title: "Community Mosque" },
        ]}
      />
      <SiteFooter />
      <ScrollReveal />
    </div>
  );
}
