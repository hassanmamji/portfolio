import { githubHidden, profile as me } from "@/lib/data";
import { getProfile, getRepos } from "@/lib/github";

const languageColors: Record<string, string> = {
  Blade: "#f7523f",
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  PHP: "#8892bf",
  HTML: "#e34c26",
  CSS: "#7c5bc7",
  Python: "#3572a5",
  Java: "#b07219",
};

export default async function GithubRepos() {
  // The banner always shows. Numbers and languages appear only when GitHub answers.
  const [p, r] = await Promise.allSettled([getProfile(), getRepos()]);
  const profile = p.status === "fulfilled" ? p.value : null;
  const repos = r.status === "fulfilled" ? r.value : [];

  const hidden = githubHidden.map((n) => n.toLowerCase());
  const counts = new Map<string, number>();
  for (const repo of repos) {
    if (repo.fork || !repo.language || hidden.includes(repo.name.toLowerCase())) continue;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  }
  const languages = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([name]) => name);

  const login = profile?.login ?? me.github;
  const stats = profile
    ? [
        ["Repositories", profile.public_repos],
        ["Followers", profile.followers],
        ["Following", profile.following],
      ]
    : [];

  return (
    <div className="relative overflow-hidden rounded-[2rem] border-2 border-black bg-[#F1F1F4] p-8 text-[#0a0a0a] sm:p-12">
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 text-black/[0.04] sm:-right-12 sm:-top-12 sm:h-80 sm:w-80"
        aria-hidden
      >
        <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
      </svg>

      <div className={`relative grid gap-10 ${stats.length ? "lg:grid-cols-[1.4fr_1fr] lg:items-end" : ""}`}>
        <div>
          {profile && (
            <div className="mb-6 flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.avatar_url} alt="" className="h-11 w-11 rounded-full border-2 border-black/20" />
              <span className="text-sm text-muted">@{login}</span>
            </div>
          )}
          <h3 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">See my code on GitHub</h3>
          <p className="mt-4 max-w-lg text-muted">
            The source code behind my projects lives on GitHub. Follow along to see what I am building next.
          </p>

          {languages.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Languages used">
              {languages.map((l) => (
                <li key={l} className="flex items-center gap-2 rounded-full border border-black/20 bg-white px-3.5 py-1.5 text-xs font-medium">
                  <span className="h-2 w-2 rounded-full" style={{ background: languageColors[l] ?? "#9ca3af" }} aria-hidden />
                  {l}
                </li>
              ))}
            </ul>
          )}

          <a
            href={`https://github.com/${login}`}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-block rounded-full bg-[#0a0a0a] px-7 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
          >
            Visit @{login} ↗
          </a>
        </div>

        {stats.length > 0 && (
          <dl className="grid grid-cols-3 divide-x divide-black/10 rounded-2xl border border-black/10 bg-white py-6 text-center">
            {stats.map(([label, value]) => (
              <div key={label} className="px-2">
                <dd className="font-display text-4xl font-bold">{value}</dd>
                <dt className="mt-1 text-xs text-muted">{label}</dt>
              </div>
            ))}
          </dl>
        )}
      </div>
    </div>
  );
}