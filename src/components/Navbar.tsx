"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Works" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 z-50 flex w-full justify-between px-8 py-5 transition-colors ${
        scrolled ? "bg-white/70 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <a href="#top" className="text-sm font-medium text-ink">
        Jingjing Mo
      </a>
      <div className="flex gap-2">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="cursor-pointer rounded-full border-2 border-accent px-4 py-1.5 text-sm font-medium text-ink transition hover:bg-accent"
          >
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
