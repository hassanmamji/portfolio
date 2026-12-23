import type { Project } from "@/lib/data";

export type Tone = { bg: string; fg: string; ring: string; frame: string };

const dark = (bg: string): Tone => ({ bg, fg: "#ffffff", ring: "rgba(255,255,255,0.75)", frame: "rgba(255,255,255,0.35)" });
const light = (bg: string): Tone => ({ bg, fg: "#0a0a0a", ring: "transparent", frame: "#0a0a0a" });

// Card palette: black, soft grey, slate and pale blue-grey. They cycle automatically.
const tones: Tone[] = [dark("#0a0a0a"), light("#E8E8EC"), dark("#1E293B"), light("#DCE5EE")];

// Same colours are used on the cards and on each project's own page.
// If a project has its own colour, readable text is picked automatically.
export function toneFor(p: Project, i: number): Tone {
  if (!p.color) return tones[i % tones.length];
  const hex = p.color.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((k) => parseInt(hex.slice(k, k + 2), 16));
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.6 ? light(p.color) : dark(p.color);
}