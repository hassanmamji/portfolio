import Link from "next/link";
import SocialIcons from "@/components/SocialIcons";
import { profile, projects, skills } from "@/lib/data";

const nav = [
  { href: "/#skills", label: "Skills" },
  { href: "/#projects", label: "Projects" },
  { href: "/#github", label: "GitHub" },
  { href: "/#contact", label: "Contact" },
];

const col = "font-display text-sm font-semibold text-fg";
const item = "text-sm text-muted transition-colors hover:text-fg";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white text-fg">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className={col}>Contact</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={`mailto:${profile.email}`} className={`${item} break-all`}>{profile.email}</a>
              </li>
              <li>
                <a href={`https://github.com/${profile.github}`} target="_blank" rel="noreferrer" className={item}>GitHub</a>
              </li>
              <li className="text-sm text-muted">{profile.location}</li>
            </ul>
          </div>
          <div>
            <h3 className={col}>Technologies</h3>
            <ul className="mt-4 space-y-3">
              {skills.flatMap((g) => g.items).map((s) => (
                <li key={s} className="text-sm text-muted">{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={col}>Projects</h3>
            <ul className="mt-4 space-y-3">
              {projects.map((p) => (
                <li key={p.slug}>
                  <Link href={`/projects/${p.slug}`} className={item}>{p.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={col}>Quick navigation</h3>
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