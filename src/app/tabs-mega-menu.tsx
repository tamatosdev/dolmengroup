"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import arrowDown from "../../assets/arrow-down.svg";
import menuIcon from "../../assets/menu-icon.png";
import type { MenuTab, SocialLinks } from "../sanity/site";
import { acquireMegaLock, releaseMegaLock } from "./mega-menu-lock";
import MegaMenuSocials from "./mega-menu-socials";
import SmartLink from "./smart-link";
import { useIsClient } from "./use-is-client";
import { useMegaMenuDismiss } from "./use-mega-menu-dismiss";

type TabsMegaMenuProps = { menuKey: string; label: string; tabs: MenuTab[]; socials: SocialLinks };

export default function TabsMegaMenu({ menuKey, label, tabs, socials }: TabsMegaMenuProps) {
  const panelId = `mega-panel-${menuKey}`;
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [activeTabKey, setActiveTabKey] = useState(tabs[0].key);
  const isMounted = useIsClient();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeTab = tabs.find((tab) => tab.key === activeTabKey) ?? tabs[0];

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
      if ((event as CustomEvent<string>).detail !== menuKey && isOpen) {
        beginClose();
      }
    };
    window.addEventListener("mega-menu-open", handleOtherMenu);
    return () => {
      window.removeEventListener("mega-menu-open", handleOtherMenu);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, [isOpen, menuKey]);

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
    panelId,
    triggerSelector: ".business-menu.is-open > .business-menu-trigger",
    onDismiss: beginClose,
  });

  const toggleMenu = () => {
    if (isOpen) {
      beginClose();
      return;
    }
    window.dispatchEvent(new CustomEvent("mega-menu-open", { detail: menuKey }));
    setIsOpen(true);
  };

  return (
    <li className={`business-menu${isOpen ? " is-open" : ""}`}>
      <button
        className="business-menu-trigger"
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={toggleMenu}
      >
        {label.toUpperCase()}
        <Image className="navigation-arrow" src={arrowDown} alt="" aria-hidden="true" />
      </button>

      {(isOpen || isClosing) && isMounted && createPortal(
        <div className={`business-mega-panel project-mega-panel${isClosing ? " is-closing" : ""}`} id={panelId}>
          <div className="mega-panel-toolbar">
            <p className="mega-panel-title">{label}</p>
            <button className="mega-menu-close" type="button" aria-label={`Close ${label} menu`} onClick={() => beginClose(true)}>
              <span />
              <span />
            </button>
          </div>
          <div className="business-mega-tabs" role="tablist" aria-label={`${label} categories`}>
            {tabs.map((tab) => (
              <button
                className={`business-mega-tab${activeTab.key === tab.key ? " is-active" : ""}`}
                type="button"
                role="tab"
                aria-selected={activeTab.key === tab.key}
                key={tab.key}
                onClick={() => setActiveTabKey(tab.key)}
              >
                {activeTab.key === tab.key && (
                  <Image className="business-mega-tab-icon" src={menuIcon} alt="" aria-hidden="true" />
                )}
                {tab.label}
              </button>
            ))}
          </div>
          <div className="business-mega-cards" key={activeTab.key}>
            {activeTab.cards.map((card) => (
              <SmartLink className="business-mega-card" href={card.link} key={card.key} onClick={() => beginClose()}>
                <Image src={card.image.src} alt="" fill sizes="(max-width: 1024px) 70vw, 220px" />
                <span className="business-mega-card-shade" />
                <span className="business-mega-card-copy">
                  <strong>{card.title}</strong>
                </span>
              </SmartLink>
            ))}
          </div>
          <MegaMenuSocials socials={socials} onNavigate={() => beginClose()} />
        </div>,
        document.body,
      )}
    </li>
  );
}
