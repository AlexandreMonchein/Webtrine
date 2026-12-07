import classNames from "classnames";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";

import { getClient } from "../../store/state.selector";
import styles from "./modernNavbar.module.css";
import type { ModernNavbarProps, NavItem } from "./modernNavbar.types";

const ModernNavbar: React.FC<ModernNavbarProps> = (props) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);
  const [openMobileSubMenu, setOpenMobileSubMenu] = useState<string | null>(
    null,
  );
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const { logo, navigationItems } = props;

  const { name: clientName } = useSelector(getClient);

  // Handle click outside to close mobile menu
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (
        isMobileMenuOpen &&
        !target.closest("[data-mobile-menu]") &&
        !target.closest("[data-mobile-button]")
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMobileMenuOpen]);

  // Handle escape key to close menus
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        setOpenSubMenu(null);
        setOpenMobileSubMenu(null);
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const handleSubMenuEnter = useCallback((itemLabel: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setOpenSubMenu(itemLabel);
  }, []);

  const handleSubMenuLeave = useCallback(() => {
    timeoutRef.current = setTimeout(() => {
      setOpenSubMenu(null);
    }, 150);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    setOpenMobileSubMenu(null);
  };

  const toggleMobileSubMenu = (itemLabel: string) => {
    setOpenMobileSubMenu(openMobileSubMenu === itemLabel ? null : itemLabel);
  };

  const renderDesktopNavItem = (item: NavItem) => {
    const hasSubItems = item.subItems && item.subItems.length > 0;
    const isSubMenuOpen = openSubMenu === item.label;

    return (
      <div
        className={styles.navItem}
        key={item.label}
        onMouseEnter={() => hasSubItems && handleSubMenuEnter(item.label)}
        onMouseLeave={handleSubMenuLeave}
      >
        <a
          className={classNames(styles.navLink, {
            [styles.navLinkHasSubItems]: hasSubItems,
          })}
          href={item.href || "#"}
          onClick={(e) => {
            if (hasSubItems && !item.href) {
              e.preventDefault();
            }
          }}
          role={hasSubItems ? "button" : "link"}
          aria-haspopup={hasSubItems ? "true" : "false"}
          aria-expanded={hasSubItems ? isSubMenuOpen : undefined}
        >
          {item.label}
        </a>

        {hasSubItems && (
          <div
            className={classNames(styles.subMenu, {
              [styles.subMenuOpen]: isSubMenuOpen,
            })}
            role="menu"
          >
            {item.subItems?.map((subItem) => (
              <a
                className={styles.subMenuItem}
                key={subItem.label}
                href={subItem.href}
                role="menuitem"
              >
                <div className={styles.subMenuItemTitle}>{subItem.label}</div>
                {subItem.description && (
                  <div className={styles.subMenuItemDescription}>
                    {subItem.description}
                  </div>
                )}
              </a>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderMobileNavItem = (item: NavItem) => {
    const hasSubItems = item.subItems && item.subItems.length > 0;
    const isExpanded = openMobileSubMenu === item.label;

    return (
      <div className={styles.mobileNavItem} key={item.label}>
        <a
          className={styles.mobileNavLink}
          href={hasSubItems ? "#" : item.href}
          onClick={(e) => {
            if (hasSubItems) {
              e.preventDefault();
              toggleMobileSubMenu(item.label);
            } else {
              setIsMobileMenuOpen(false);
            }
          }}
          aria-expanded={hasSubItems ? isExpanded : undefined}
        >
          {item.label}
          {hasSubItems && (
            <div
              className={classNames(styles.mobileExpandIcon, {
                [styles.mobileExpandIconExpanded]: isExpanded,
              })}
            />
          )}
        </a>

        {hasSubItems && (
          <div
            className={classNames(styles.mobileSubMenu, {
              [styles.mobileSubMenuOpen]: isExpanded,
            })}
          >
            {item.subItems?.map((subItem) => (
              <a
                className={styles.mobileSubMenuItem}
                key={subItem.label}
                href={subItem.href}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {subItem.label}
              </a>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <nav
        className={styles.navbarContainer}
        role="navigation"
        aria-label="Navigation principale"
      >
        <div className={styles.navbarContent}>
          <div className={styles.navbarInner}>
            {/* Logo */}
            <div className={styles.logoContainer}>
              <a className={styles.logoLink} href="/" aria-label="Accueil">
                <img
                  className={styles.logoImage}
                  src={`${import.meta.env.BASE_URL}assets/${clientName}/icons/${logo.name}.webp`}
                  alt={logo.alt}
                />
              </a>
            </div>

            {/* Desktop Navigation */}
            <div className={styles.desktopNavigation}>
              {navigationItems.map(renderDesktopNavItem)}
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className={styles.mobileMenuButton}
              onClick={toggleMobileMenu}
              aria-label={
                isMobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"
              }
              aria-expanded={isMobileMenuOpen}
              data-mobile-button
            >
              <div
                className={classNames(styles.hamburgerIcon, {
                  [styles.hamburgerIconOpen]: isMobileMenuOpen,
                })}
              >
                <span></span>
                <span></span>
                <span></span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={classNames(styles.mobileMenu, {
            [styles.mobileMenuOpen]: isMobileMenuOpen,
          })}
          data-mobile-menu
        >
          <div className={styles.mobileMenuContent}>
            {navigationItems.map(renderMobileNavItem)}
          </div>
        </div>
      </nav>

      {/* Backdrop */}
      <div
        className={classNames(styles.backdrop, {
          [styles.backdropOpen]: isMobileMenuOpen,
        })}
        onClick={() => setIsMobileMenuOpen(false)}
        aria-hidden="true"
      />
    </>
  );
};

export default ModernNavbar;
