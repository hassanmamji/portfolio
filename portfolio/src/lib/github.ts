export type Repo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  homepage: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
};

export type GithubProfile = {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
};

function headers(): HeadersInit {
  const h: HeadersInit = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return h;
}

const user = () => process.env.GITHUB_USERNAME ?? "hassanmamji";

export async function getRepos(): Promise<Repo[]> {
  const res = await fetch(`https://api.github.com/users/${user()}/repos?sort=pushed&per_page=30`, { headers: headers(), next: { revalidate: 3600 } });
  if (!res.ok) throw new Error(`GitHub responded ${res.status}`);
  return res.json();
}

export async function getProfile(): Promise<GithubProfile> {
  const res = await fetch(`https://api.github.com/users/${user()}`, { headers: headers(), next: { revalidate: 3600 } });
  if (!res.ok) throw new Error(`GitHub responded ${res.status}`);
  return res.json();
}