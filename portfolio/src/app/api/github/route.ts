import { NextResponse } from "next/server";
import { getRepos } from "@/lib/github";

export async function GET() {
  try { return NextResponse.json(await getRepos()); }
  catch { return NextResponse.json({ error: "GitHub is unavailable" }, { status: 502 }); }
}
