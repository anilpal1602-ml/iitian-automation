"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import BrandLogo from "./BrandLogo";
import { MoreHorizontal } from "lucide-react";
import { navLinks } from "../data/siteData";

export default function Navbar() {
  const [active, setActive] = useState("#home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const ids = navLinks.map((link) => link.href.replace("#", ""));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (!sections.length) return;

    const updateActive = () => {
      const offset = 180;
      const scrollPos = window.scrollY + offset;
      let current = `#${sections[0].id}`;

      sections.forEach((section) => {
        if (section.offsetTop <= scrollPos) {
          current = `#${section.id}`;
        }
      });

      setActive(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  return (
    <header
      className={`left-0 top-0 z-50 w-full border-b border-transparent transition-all duration-300 max-md:absolute md:fixed ${
        scrolled
          ? "md:bg-white/85 md:backdrop-blur md:border-border md:shadow-[0_12px_40px_-32px_rgba(17,17,17,0.55)]"
          : "bg-transparent"
      }`}
    >
      <div className="container-xl h-20">
        <div className="relative hidden h-full items-center justify-between md:flex">
          <Link href="#home" className="flex items-center">
            <BrandLogo priority />
          </Link>
          <nav className="absolute left-1/2 flex -translate-x-1/2 items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-sm font-semibold transition-colors ${
                  active === link.href
                    ? "text-text after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-full after:bg-accent"
                    : "text-muted hover:text-text"
                }`}
                aria-current={active === link.href ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link href="#contact" className="btn-primary">
            Contact
          </Link>
        </div>

        <div className="relative grid h-full grid-cols-3 items-center md:hidden">
          <div />
          <Link href="#home" className="mx-auto flex items-center">
            <BrandLogo priority variant="light" />
          </Link>
          <button
            type="button"
            className="ml-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white text-text shadow-sm"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <MoreHorizontal className="h-5 w-5" />
          </button>
          {mobileOpen ? (
            <>
              <button
                type="button"
                className="fixed inset-0 z-40 bg-black/35 backdrop-blur-sm"
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
              />
              <div className="absolute right-0 top-full z-50 mt-3 w-full rounded-[22px] border border-border bg-white p-4 shadow-soft">
                <nav className="flex flex-col gap-2 text-base font-semibold text-text">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`rounded-xl px-4 py-3 transition-colors ${
                        active === link.href
                          ? "bg-bg text-text"
                          : "text-muted hover:bg-bg hover:text-text"
                      }`}
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </header>
  );
}
