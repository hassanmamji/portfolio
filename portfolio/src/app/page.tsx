import Link from "next/link";
import { Suspense } from "react";
import ContactForm from "@/components/ContactForm";
import GithubRepos from "@/components/GithubRepos";
import Marquee from "@/components/Marquee";
import ProjectList from "@/components/ProjectList";
import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import Spotlight from "@/components/Spotlight";
import { profile, projects, skills } from "@/lib/data";

const wrap = "mx-auto max-w-6xl px-6";

export default function Home() {
  return (
    <>
      <Spotlight>
        <section className={`${wrap} relative pb-0 pt-12 sm:pt-16`}>
          {profile.photo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={profile.photo}
              alt={profile.name}
              className="pointer-events-none absolute bottom-0 left-1/2 z-10 hidden h-[70%] max-w-none -translate-x-1/2 object-contain object-bottom sm:block"
            />
          )}
          <p className="text-center text-lg text-muted sm:text-xl">
            Hi, my name is {profile.name} and I am a<span className="caret" aria-hidden />
          </p>
          <div className="relative mt-6 flex flex-col items-center justify-center pt-8 text-center sm:min-h-[34rem] sm:pt-0">
            <h1 className="relative z-0 font-display font-extrabold uppercase leading-[0.9] tracking-tighter">
              <span className="block text-[clamp(3rem,11vw,9rem)]">Full-Stack</span>
              <span className="block text-[clamp(3.5rem,15vw,13rem)] text-accent">Developer</span>
            </h1>
            {profile.photo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={profile.photo} alt={profile.name} className="pointer-events-none mt-6 h-80 object-contain sm:hidden" />
            )}
          </div>
          <div className="relative z-20 flex flex-col gap-6 pb-12 sm:flex-row sm:items-end sm:justify-between">
            <div className="grid w-full max-w-[16rem] overflow-hidden rounded-2xl border border-line">
              <div className="p-5">
                <p className="font-display text-4xl font-bold">{projects.length}</p>
                <p className="text-sm font-medium">Projects showcased</p>
              </div>
              <div className="bg-accent p-5 text-white">
                <p className="font-display text-4xl font-bold">{skills.flatMap((g) => g.items).length}</p>
                <p className="text-sm font-medium">Core technologies</p>
              </div>
            </div>
            <div className="sm:max-w-[15rem]">
              <p className="text-sm leading-relaxed text-muted">{profile.summary}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href="/#projects"
                  className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
                >
                  View projects
                </Link>
                <Link
                  href="/#contact"
                  className="rounded-full border border-line bg-bg px-5 py-2.5 text-sm transition-colors hover:border-accent"
                >
                  Contact me
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Spotlight>

      <Marquee items={skills.flatMap((g) => g.items)} />

      <section id="about" className={`${wrap} py-14 sm:py-20`}>
        <Reveal>
          <SectionHead title="About" />
          <p className="max-w-3xl text-xl leading-relaxed text-muted">
            {profile.summary} Add a few sentences about your background and what you want to build next in{" "}
            <code className="font-mono text-sm text-fg">src/lib/data.ts</code>.
          </p>
        </Reveal>
      </section>

      <section id="skills" className={`${wrap} pb-14 sm:pb-20`}>
        <Reveal>
          <SectionHead title="Skills" note="Tools I use to build and ship web applications." />
          <div className="grid gap-6 md:grid-cols-2">
            {skills.map((g) => (
              <div key={g.group} className="rounded-2xl border border-line p-6">
                <h3 className="font-display text-lg font-semibold">{g.group}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-line px-4 py-1.5 text-sm font-medium transition-colors hover:bg-accent hover:text-white"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section id="projects" className={`${wrap} pb-14 sm:pb-20`}>
        <SectionHead title="Projects" note="Real applications I have built. Search or filter by technology." />
        <ProjectList projects={projects} />
      </section>

      <section id="github" className={`${wrap} pb-14 sm:pb-20`}>
        <SectionHead title="GitHub" note={`Latest public repositories from @${profile.github}.`} />
        <Suspense
          fallback={
            <div className="grid gap-4 sm:grid-cols-2" aria-busy="true">
              {[0, 1, 2, 3].map((n) => (
                <div key={n} className="h-24 animate-pulse rounded-xl border border-line" />
              ))}
            </div>
          }
        >
          <GithubRepos />
        </Suspense>
      </section>

      <section id="contact" className="border-t border-line">
        <div className={`${wrap} pt-14 sm:pt-20`}>
          <h2 className="font-display text-[clamp(2.5rem,8vw,6.5rem)] font-extrabold leading-[0.95] tracking-tighter">
            Got an idea?
            <br />
            <span className="text-muted">Let us build it.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg text-muted">
            Have a project or an opportunity? Send a message and I will reply by email.
          </p>
        </div>
        <div className={`${wrap} grid gap-8 py-10 sm:py-14 lg:grid-cols-[1fr_1.2fr]`}>
          <div className="space-y-6">
            <div className="rounded-2xl border border-line p-6">
              <p className="text-sm text-muted">Email</p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-1 block break-all font-display text-xl font-semibold hover:text-accent"
              >
                {profile.email}
              </a>
            </div>
            <div className="rounded-2xl border border-line p-6">
              <p className="text-sm text-muted">GitHub</p>
              <a
                href={`https://github.com/${profile.github}`}
                target="_blank"
                rel="noreferrer"
                className="mt-1 block font-display text-xl font-semibold hover:text-accent"
              >
                @{profile.github}
              </a>
            </div>
            <div className="rounded-2xl border border-line p-6">
              <p className="text-sm text-muted">Based in</p>
              <p className="mt-1 font-display text-xl font-semibold">{profile.location}</p>
            </div>
          </div>
          <div className="rounded-2xl border border-line bg-bg p-6 shadow-sm sm:p-8">
            <h3 className="mb-6 font-display text-xl font-semibold">Send a message</h3>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}