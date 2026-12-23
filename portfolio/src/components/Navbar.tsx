"use client";
import Link from "next/link";
import { useState } from "react";
import SocialIcons from "@/components/SocialIcons";

const links = [
  { href: "/#about", label: "Home" },
  { href: "/#skills", label: "Skills" },
  { href: "/#projects", label: "Projects" },
  { href: "/#github", label: "GitHub" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-4 px-6 py-3 md:grid-cols-[1fr_auto_1fr]">
        <Link href="/" className="font-display text-xl font-bold tracking-tight">PORTFOLIO<span className="text-accent">.</span></Link>
        <div className="hidden items-center gap-2 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-full border border-line px-4 py-1.5 text-sm text-muted transition-colors hover:border-accent hover:text-accent">{l.label}</Link>
          ))}
        </div>
        {/* Social icons live here on desktop and move to the footer on mobile */}
        <SocialIcons className="hidden justify-end md:flex" />
        <button className="rounded-full border border-line px-4 py-1.5 text-sm md:hidden" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      </nav>
      {open && (
        <div id="mobile-menu" className="flex flex-col gap-3 border-t border-line px-6 py-4 md:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-muted hover:text-fg">{l.label}</Link>
          ))}
        </div>
      )}
    </header>
  );
}