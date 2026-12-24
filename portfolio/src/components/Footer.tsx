import Link from "next/link";
import SocialIcons from "@/components/SocialIcons";
import { profile, projects, skills, social } from "@/lib/data";

const nav = [
  { href: "/#skills", label: "Skills" },
  { href: "/#projects", label: "Projects" },
  { href: "/#github", label: "GitHub" },
  { href: "/#contact", label: "Contact" },
];

const heading = "font-display text-sm font-semibold text-fg";
const item = "text-sm leading-snug text-muted transition-colors hover:text-fg";

// External profile links shown as plain text, only when a link is filled in data.ts
const profiles = [
  { label: "LinkedIn", href: social.linkedin },
  { label: "Instagram", href: social.instagram },
  { label: "Facebook", href: social.facebook },
  { label: "GitHub", href: `https://github.com/${profile.github}` },
].filter((l) => l.href);

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white text-fg">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 lg:grid-cols-4">
          <div>
            <h3 className={heading}>Contact Me</h3>
            <ul className="mt-4 space-y-3">
              {profile.phone && (
                <li>
                  <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className={item}>{profile.phone}</a>
                </li>
              )}
              <li>
                <a href={`mailto:${profile.email}`} className={`${item} break-all`}>{profile.email}</a>
              </li>
              <li className="text-sm text-muted">{profile.location}</li>
              {profiles.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noreferrer" className={item}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={heading}>Projects</h3>
            <ul className="mt-4 space-y-3">
              {projects.map((p) => (
                <li key={p.slug}>
                  <Link href={`/projects/${p.slug}`} className={item}>{p.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={heading}>Technologies</h3>
            <ul className="mt-4 space-y-3">
              {skills.flatMap((g) => g.items).map((s) => (
                <li key={s} className="text-sm leading-snug text-muted">{s}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={heading}>Quick Navigation</h3>
            <ul className="mt-4 space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className={item}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* On mobile the social icons sit here, because the navbar has no room for them */}
        <div className="flex flex-wrap items-center gap-4 border-t border-line py-6 md:hidden">
          <span className="font-display text-sm font-semibold text-fg">Follow me</span>
          <SocialIcons />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line py-6 text-sm text-muted">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <a href="#main" className="transition-colors hover:text-fg">Back to top</a>
        </div>
      </div>
    </footer>
  );
}