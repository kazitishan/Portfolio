"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import info from "@/data/info.json";

const { profile, pages } = info;

// The name in the corner links home, so Home doesn't need its own link
const navPages = pages.filter((page) => page.href !== "/");

function isActive(pathname, href) {
  const path = pathname.replace(/\/$/, "");
  return path === href || path.startsWith(`${href}/`);
}

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const pathname = usePathname();

  // Close the menu when clicking/tapping outside of it
  useEffect(() => {
    if (!menuOpen) return;
    const handleClick = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener("pointerdown", handleClick);
    return () => document.removeEventListener("pointerdown", handleClick);
  }, [menuOpen]);

  const linkClass = (href) =>
    `text-sm transition ${isActive(pathname, href) ? "text-white" : "text-neutral-400 hover:text-white"}`;

  return (
    <header ref={headerRef} className="sticky top-0 z-50 border-b border-neutral-800 bg-background/80 backdrop-blur">
      <nav className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="font-semibold">
          {profile.name}
        </Link>

        { /* Pages (wide screens) */ }
        <div className="hidden sm:flex gap-6">
          {navPages.map((page) => (
            <Link key={page.href} href={page.href} className={linkClass(page.href)}>
              {page.name}
            </Link>
          ))}
        </div>

        { /* Hamburger button (narrow screens) */ }
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="sm:hidden p-1 rounded opacity-70 hover:opacity-100 transition"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <img src={menuOpen ? "/icons/close.svg" : "/icons/menu.svg"} alt="" className="w-5 h-5" />
        </button>
      </nav>

      { /* Mobile menu */ }
      {menuOpen && (
        <div id="mobile-menu" className="sm:hidden border-t border-neutral-800 px-6 py-3 flex flex-col gap-3">
          {navPages.map((page) => (
            <Link key={page.href} href={page.href} onClick={() => setMenuOpen(false)} className={linkClass(page.href)}>
              {page.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

export default NavBar;
