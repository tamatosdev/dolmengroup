"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import arrowDown from "../../assets/arrow-down.svg";
import menuIcon from "../../assets/menu-icon.png";
import dolmenMallTariqRoad from "../../assets/dolmenmall-tariqroad-new.jpg";
import dolmenMallLahore from "../../assets/dolmenmal-lahore-new.jpg";
import dolmenMallHyderi from "../../assets/dolmenmall-hyderi-new.jpg";
import dolmenMallClifton from "../../assets/dolmen-mall-cliftan-new.jpg";
import dolmenCityIslamabad from "../../assets/Dolmen City Islamabad page/web/menu.jpg";
import dolmenCityKarachi from "../../assets/dolmen-city-karachi-2.jpg";
import skyTowers from "../../assets/sky-towe-new.jpg";
import executiveTower from "../../assets/executive-tower-new.jpg";
import corporateOfficeBlock from "../../assets/corporate-office-new.jpg";
import groveResidency from "../../assets/grove-new.jpg";
import harbourFront from "../../assets/harbour-front-new.jpg";
// Tilt-shift blurred card, like grove-new.jpg.
import dolmenResidencesIslamabad from "../../assets/dolmen-residences-islamabad-new.jpg";
import { acquireMegaLock, releaseMegaLock } from "./mega-menu-lock";
import { SHOW_DOLMEN_CITY_ISLAMABAD } from "./project-visibility";
import { useIsClient } from "./use-is-client";
import Link from "next/link";
import { projectHref } from "./project-pages";
import { useMegaMenuDismiss } from "./use-mega-menu-dismiss";

type ProjectCategory = "COMMUNITY" | "MALLS" | "OFFICES" | "RESIDENCES";
type Project = { category: Exclude<ProjectCategory, "COMMUNITY">; image: typeof dolmenMallTariqRoad; title: string; caption: string };

const projects: Project[] = [
  { category: "MALLS", image: dolmenMallLahore, title: "Dolmen Mall Lahore", caption: "DESTINATION OF CHOICE" },
  { category: "MALLS", image: dolmenMallClifton, title: "Dolmen Mall Clifton", caption: "REVOLUTIONIZING SHOPPING EXPERIENCE" },
  { category: "MALLS", image: dolmenMallTariqRoad, title: "Dolmen Mall Tariq Road", caption: "AT THE HEART OF KARACHI" },
  { category: "MALLS", image: dolmenMallHyderi, title: "Dolmen Mall Hyderi", caption: "YOUR NEIGHBOURHOOD MALL" },
  { category: "OFFICES", image: harbourFront, title: "The Harbour Front", caption: "WHERE BUSINESS MEETS THE SEA" },
  { category: "OFFICES", image: skyTowers, title: "Sky Towers", caption: "ELEVATED BUSINESS, REDEFINED" },
  { category: "OFFICES", image: corporateOfficeBlock, title: "Corporate Office Block", caption: "PRESTIGE IN EVERY DETAIL" },
  { category: "OFFICES", image: executiveTower, title: "Executive Tower", caption: "THE ADDRESS OF DISTINCTION" },
  { category: "RESIDENCES", image: groveResidency, title: "The Grove Residency", caption: "A PLACE CALLED HOME" },
  ...(SHOW_DOLMEN_CITY_ISLAMABAD
    ? [
        {
          category: "RESIDENCES" as const,
          image: dolmenResidencesIslamabad,
          title: "Dolmen Residences Islamabad",
          caption: "CRAFTED FOR MODERN LIVING",
        } satisfies Project,
      ]
    : []),
];

const communityProjects = [
  { image: dolmenCityKarachi, title: "Dolmen City Karachi", caption: "RESORT STYLE LIVING" },
  ...(SHOW_DOLMEN_CITY_ISLAMABAD
    ? [
        {
          image: dolmenCityIslamabad,
          title: "Dolmen City Islamabad",
          caption: "RESORT STYLE LIVING",
        },
      ]
    : []),
];

const categories: ProjectCategory[] = ["COMMUNITY", "MALLS", "OFFICES", "RESIDENCES"];

const categoryLabels: Record<ProjectCategory, string> = {
  COMMUNITY: "Community",
  MALLS: "Malls",
  OFFICES: "Offices",
  RESIDENCES: "Residence",
};

export default function ProjectMegaMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("COMMUNITY");
  const isMounted = useIsClient();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const visibleProjects = activeCategory === "COMMUNITY"
    ? communityProjects
    : projects.filter((project) => project.category === activeCategory);

  const beginClose = (restoreMobileNav = false) => {
    setIsClosing(true);
    closeTimer.current = setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
      if (restoreMobileNav) {
        window.dispatchEvent(new CustomEvent("mega-menu-close"));
      }
    }, 350);
  };

  useEffect(() => {
    const handleOtherMenu = (event: Event) => {
      if ((event as CustomEvent<string>).detail !== "projects" && isOpen) {
        beginClose();
      }
    };
    window.addEventListener("mega-menu-open", handleOtherMenu);
    return () => {
      window.removeEventListener("mega-menu-open", handleOtherMenu);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!(isOpen || isClosing)) {
      return;
    }
    acquireMegaLock();
    return () => releaseMegaLock();
  }, [isOpen, isClosing]);

  useMegaMenuDismiss({
    isOpen,
    isClosing,
    panelId: "project-mega-panel",
    triggerSelector: ".business-menu.is-open > .business-menu-trigger",
    onDismiss: beginClose,
  });

  const toggleMenu = () => {
    if (isOpen) {
      beginClose();
      return;
    }
    window.dispatchEvent(new CustomEvent("mega-menu-open", { detail: "projects" }));
    setIsOpen(true);
  };

  return (
    <li className={`business-menu${isOpen ? " is-open" : ""}`}>
      <button
        className="business-menu-trigger"
        type="button"
        aria-expanded={isOpen}
        aria-controls="project-mega-panel"
        onClick={toggleMenu}
      >
        PROJECTS
        <Image className="navigation-arrow" src={arrowDown} alt="" aria-hidden="true" />
      </button>

      {(isOpen || isClosing) && isMounted && createPortal(
        <div className={`business-mega-panel project-mega-panel${isClosing ? " is-closing" : ""}`} id="project-mega-panel">
          <div className="mega-panel-toolbar">
            <p className="mega-panel-title">Projects</p>
            <button className="mega-menu-close" type="button" aria-label="Close projects menu" onClick={() => beginClose(true)}>
              <span />
              <span />
            </button>
          </div>
          <div className="business-mega-tabs" role="tablist" aria-label="Project categories">
            {categories.map((category) => (
              <button
                className={`business-mega-tab${activeCategory === category ? " is-active" : ""}`}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                key={category}
                onClick={() => setActiveCategory(category)}
              >
                {activeCategory === category && (
                  <Image className="business-mega-tab-icon" src={menuIcon} alt="" aria-hidden="true" />
                )}
                {categoryLabels[category]}
              </button>
            ))}
          </div>
          <div className="business-mega-cards" key={activeCategory}>
            {visibleProjects.map((project) => (
              <Link
                className="business-mega-card"
                href={projectHref(project.title)}
                key={project.title}
                onClick={() => beginClose()}
              >
                <Image src={project.image} alt="" fill sizes="(max-width: 1024px) 70vw, 220px" />
                <span className="business-mega-card-shade" />
                <span className="business-mega-card-copy">
                  <strong>{project.title}</strong>
                </span>
              </Link>
            ))}
          </div>
          <div className="business-mega-footer">
            <div>
              <a href="#instagram" onClick={() => beginClose()}>INSTAGRAM</a>
              <a href="#facebook" onClick={() => beginClose()}>FACEBOOK</a>
              <a
                href="https://www.linkedin.com/company/dolmengroup/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => beginClose()}
              >
                LINKEDIN
              </a>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </li>
  );
}
