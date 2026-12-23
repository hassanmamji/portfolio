"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import ProjectPreview from "@/components/ProjectPreview";
import type { Project } from "@/lib/data";
import { toneFor } from "@/lib/tones";

const spans = ["md:col-span-4", "md:col-span-2", "md:col-span-2", "md:col-span-4"];

export default function ProjectList({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");
  const [tech, setTech] = useState<string | null>(null);
  const allTech = useMemo(() => Array.from(new Set(projects.flatMap((p) => p.tech))).sort(), [projects]);
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter(
      (p) => (!tech || p.tech.includes(tech)) && (!q || `${p.title} ${p.summary} ${p.tech.join(" ")}`.toLowerCase().includes(q)),
    );
  }, [projects, query, tech]);

  const chip = (active: boolean) =>
    `rounded-md border px-3 py-1.5 text-sm transition-colors ${
      active ? "border-accent bg-accent text-white" : "border-line text-muted hover:border-accent hover:text-fg"
    }`;

  return (
    <div>
      <div className="mb-8 space-y-4">
        <label htmlFor="project-search" className="sr-only">Search projects</label>
        <input
          id="project-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search projects or technologies"
          className="w-full rounded-md border border-line bg-transparent px-4 py-3 outline-none focus:border-accent"
        />
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by technology">
          <button onClick={() => setTech(null)} aria-pressed={tech === null} className={chip(tech === null)}>All</button>
          {allTech.map((t) => (
            <button key={t} onClick={() => setTech(tech === t ? null : t)} aria-pressed={tech === t} className={chip(tech === t)}>{t}</button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="rounded-xl border border-dashed border-line p-10 text-center">
          <p className="font-medium">No projects match your search.</p>
          <button onClick={() => { setQuery(""); setTech(null); }} className="mt-3 text-sm text-accent underline underline-offset-4">Clear filters</button>
        </div>
      ) : (
        <ul className="grid gap-6 md:grid-cols-6">
          {visible.map((p, i) => {
            const baseSpan = spans[i % spans.length];
            const isLast = i === visible.length - 1;
            const span = isLast && baseSpan === "md:col-span-4" ? "md:col-span-6" : baseSpan;
            const wide = span !== "md:col-span-2";
            const tone = toneFor(p, i);
            const hasPreview = Boolean(p.preview || p.image);
            return (
              <li key={p.slug} className={span}>
                <Link
                  href={`/projects/${p.slug}`}
                  style={{ background: tone.bg, color: tone.fg }}
                  className={`group relative flex h-full min-h-[26rem] flex-col overflow-hidden rounded-[2rem] border-2 border-black px-7 pt-7 transition-transform hover:-translate-y-1 ${
                    wide ? "md:flex-row md:gap-8" : ""
                  }`}
                >
                  <span
                    style={{ background: "#0a0a0a", color: "#ffffff", boxShadow: `0 0 0 2px ${tone.ring}` }}
                    className="absolute right-6 top-6 z-10 flex h-12 w-12 items-center justify-center rounded-full transition-transform group-hover:rotate-45"
                    aria-hidden
                  >
                    ↗
                  </span>

                  <div className={`flex flex-col pb-7 ${wide ? "md:w-[44%]" : ""}`}>
                    {p.category && (
                      <span className="mb-5 w-fit rounded-full border border-current/40 px-4 py-1.5 text-sm font-medium">
                        {p.category}
                      </span>
                    )}
                    <h3 className="pr-14 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">{p.title}</h3>
                    <p className="mt-4 max-w-md text-base leading-relaxed opacity-90">{p.summary}</p>
                    {p.tech.length > 0 && (
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {p.tech.map((t) => (
                          <li key={t} className="rounded-full border border-current/40 px-3 py-1 text-xs font-medium">{t}</li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className={`mt-auto flex flex-1 items-end ${wide ? "md:mt-0" : ""}`}>
                    {hasPreview ? (
                      <div style={{ borderColor: tone.frame }} className="w-full overflow-hidden rounded-t-2xl border-2 border-b-0 bg-white shadow-xl transition-transform duration-300 group-hover:-translate-y-2">
                        <div className="flex items-center gap-1.5 border-b border-black/10 bg-[#F1F1F4] px-3 py-2">
                          <span className="h-2 w-2 rounded-full bg-black/20" />
                          <span className="h-2 w-2 rounded-full bg-black/20" />
                          <span className="h-2 w-2 rounded-full bg-black/20" />
                        </div>
                        <div className="h-56 overflow-hidden sm:h-64">
                          {p.preview ? (
                            <ProjectPreview kind={p.preview} />
                          ) : (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={p.image} alt={`${p.title} preview`} className="h-full w-full object-cover object-top" />
                          )}
                        </div>
                      </div>
                    ) : (
                      <p className="w-full select-none font-display text-6xl font-extrabold uppercase leading-none tracking-tighter opacity-10 sm:text-7xl" aria-hidden>
                        {p.title}
                      </p>
                    )}
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
      <p className="mt-5 text-sm text-muted" aria-live="polite">{visible.length} of {projects.length} projects shown</p>
    </div>
  );
}