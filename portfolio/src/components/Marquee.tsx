import type { IconType } from "react-icons";
import {
  SiBootstrap, SiCss, SiDocker, SiExpress, SiFigma, SiFirebase, SiGit, SiGithub, SiHtml5, SiJavascript,
  SiLaravel, SiMongodb, SiMysql, SiNextdotjs, SiNodedotjs, SiNpm, SiPhp, SiPostgresql, SiPostman, SiReact,
  SiSocketdotio, SiSupabase, SiTailwindcss, SiTypescript, SiVercel, SiVite,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

// Official brand colours. Logos that are black are shown in white so they stay visible on the dark band.
const icons: Record<string, { Icon: IconType; color: string }> = {
  html: { Icon: SiHtml5, color: "#E34F26" },
  css: { Icon: SiCss, color: "#2965F1" },
  javascript: { Icon: SiJavascript, color: "#F7DF1E" },
  typescript: { Icon: SiTypescript, color: "#3178C6" },
  "react.js": { Icon: SiReact, color: "#61DAFB" },
  react: { Icon: SiReact, color: "#61DAFB" },
  "next.js": { Icon: SiNextdotjs, color: "#FFFFFF" },
  "node.js": { Icon: SiNodedotjs, color: "#5FA04E" },
  express: { Icon: SiExpress, color: "#FFFFFF" },
  php: { Icon: SiPhp, color: "#8892BF" },
  laravel: { Icon: SiLaravel, color: "#FF2D20" },
  tailwindcss: { Icon: SiTailwindcss, color: "#06B6D4" },
  mysql: { Icon: SiMysql, color: "#4479A1" },
  mongodb: { Icon: SiMongodb, color: "#47A248" },
  supabase: { Icon: SiSupabase, color: "#3ECF8E" },
  vite: { Icon: SiVite, color: "#646CFF" },
  git: { Icon: SiGit, color: "#F05032" },
  github: { Icon: SiGithub, color: "#FFFFFF" },
  vscode: { Icon: VscVscode, color: "#3EA6FF" },
  vercel: { Icon: SiVercel, color: "#FFFFFF" },
  postman: { Icon: SiPostman, color: "#FF6C37" },
  figma: { Icon: SiFigma, color: "#F24E1E" },
  docker: { Icon: SiDocker, color: "#2496ED" },
  bootstrap: { Icon: SiBootstrap, color: "#9B6CF0" },
  firebase: { Icon: SiFirebase, color: "#FFCA28" },
  postgresql: { Icon: SiPostgresql, color: "#5B9BD5" },
  "socket.io": { Icon: SiSocketdotio, color: "#FFFFFF" },
  npm: { Icon: SiNpm, color: "#CB3837" },
};

const find = (name: string) => icons[name.toLowerCase().replace(/\s+/g, "")];

export default function Marquee({ items }: { items: string[] }) {
  const set = [...items, ...items];
  return (
    <div
      className="group overflow-hidden bg-[#0a0a0a] py-6 text-white [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]"
      aria-label={`Skills: ${items.join(", ")}`}
    >
      <div className="marquee-track flex w-max group-hover:[animation-play-state:paused]" aria-hidden>
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {set.map((name, i) => {
              const hit = find(name);
              return (
                <span key={`${copy}-${i}`} className="flex items-center gap-3 pr-14">
                  {hit ? <hit.Icon size={30} color={hit.color} /> : <span className="h-2 w-2 rounded-full bg-white/40" />}
                  <span className="font-display text-lg font-semibold">{name}</span>
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}