import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectPreview from "@/components/ProjectPreview";
import { projects } from "@/lib/data";
import { toneFor } from "@/lib/tones";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary } : {};
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-5 border-t border-line py-10 lg:grid-cols-[1fr_2.2fr] lg:gap-10">
      <h2 className="font-display text-2xl font-bold tracking-tight">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const p = projects[index];
  const tone = toneFor(p, index);
  const nextIndex = (index + 1) % projects.length;
  const next = projects.length > 1 ? projects[nextIndex] : null;
  const nextTone = next ? toneFor(next, nextIndex) : null;
  const hasPreview = Boolean(p.preview || p.image);

  const text: [string, string | undefined][] = [
    ["Problem", p.problem],
    ["My contribution", p.contribution],
    ["Challenges", p.challenges],
    ["Solutions", p.solutions],
  ];

  return (
    <article className="mx-auto max-w-6xl px-6 pb-14 pt-10 sm:pb-20 sm:pt-14">
      <Link href="/#projects" className="text-sm text-muted transition-colors hover:text-fg">← Back to projects</Link>

      <header
        style={{ background: tone.bg, color: tone.fg }}
        className="mt-6 overflow-hidden rounded-[2rem] border-2 border-black px-6 pt-8 sm:px-10 sm:pt-10 lg:flex lg:gap-10"
      >
        <div className={`pb-8 lg:pb-10 ${hasPreview ? "lg:w-[44%]" : "lg:w-full"}`}>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            {p.category && <span className="rounded-full border border-current/40 px-4 py-1.5 font-medium">{p.category}</span>}
            <span className="font-medium uppercase tracking-widest opacity-70">Project {String(index + 1).padStart(2, "0")}</span>
          </div>
          <h1 className="mt-5 font-display text-[clamp(2.5rem,7vw,5rem)] font-extrabold leading-[1.02] tracking-tight">{p.title}</h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed opacity-90">{p.summary}</p>

          {p.tech.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <li key={t} className="rounded-full border border-current/40 px-3.5 py-1.5 text-xs font-medium">{t}</li>
              ))}
            </ul>
          )}

          {(p.live || p.github) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer"
                  style={{ boxShadow: `0 0 0 2px ${tone.ring}` }}
                  className="rounded-full bg-[#0a0a0a] px-6 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
                >
                  Open live project ↗
                </a>
              )}
              {p.github && (
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-current/50 px-6 py-3 text-sm font-medium transition-transform hover:-translate-y-0.5"
                >
                  View source code ↗
                </a>
              )}
            </div>
          )}
        </div>

        {hasPreview && (
          <div className="flex items-end lg:flex-1">
            <div
              style={{ borderColor: tone.frame }}
              className="w-full overflow-hidden rounded-t-2xl border-2 border-b-0 bg-white shadow-xl"
            >
              <div className="flex items-center gap-1.5 border-b border-black/10 bg-[#F1F1F4] px-3 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-black/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-black/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-black/20" />
              </div>
              <div className="h-72 overflow-hidden sm:h-80 lg:h-[26rem]">
                {p.preview ? (
                  <ProjectPreview kind={p.preview} />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.image} alt={`${p.title} screenshot`} className="h-full w-full object-cover object-top" />
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      <div className="mt-10">
        {p.features && p.features.length > 0 && (
          <Block title="Key features">
            <ul className="grid gap-4 sm:grid-cols-2">
              {p.features.map((f, n) => (
                <li key={f} className="rounded-2xl border border-line p-5">
                  <span className="font-display text-sm font-bold text-muted">{String(n + 1).padStart(2, "0")}</span>
                  <p className="mt-2 font-medium leading-snug">{f}</p>
                </li>
              ))}
            </ul>
          </Block>
        )}

        <Block title="Overview">
          <p className="max-w-2xl text-lg leading-relaxed text-muted">{p.summary}</p>
        </Block>

        {text.filter(([, v]) => v).map(([label, v]) => (
          <Block key={label} title={label}>
            <p className="max-w-2xl text-lg leading-relaxed text-muted">{v}</p>
          </Block>
        ))}
        <div className="border-t border-line" />
      </div>

      {next && nextTone && (
        <Link
          href={`/projects/${next.slug}`}
          style={{ background: nextTone.bg, color: nextTone.fg }}
          className="group mt-12 flex items-center justify-between rounded-[2rem] border-2 border-black p-8 transition-transform hover:-translate-y-1 sm:p-10"
        >
          <div>
            <p className="text-sm opacity-70">Next project</p>
            <p className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">{next.title}</p>
          </div>
          <span
            style={{ boxShadow: `0 0 0 2px ${nextTone.ring}` }}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0a0a0a] text-white transition-transform group-hover:rotate-45"
            aria-hidden
          >
            ↗
          </span>
        </Link>
      )}
    </article>
  );
}