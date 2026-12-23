// Miniature of the CV-Analyzer upload screen. The texts come from the project's own upload page.
export default function CvPreview() {
  return (
    <div className="flex h-full w-full flex-col items-center bg-[#0f0b1e] px-4 pt-5 text-center text-white" role="img" aria-label="CV Analyzer upload screen">
      <span className="rounded-full border border-violet-400/40 bg-violet-500/15 px-3 py-1 text-[9px] text-violet-200">✨ AI Powered Resume Review</span>
      <p className="mt-3 text-sm font-bold leading-tight sm:text-base">Apni CV ko next level pe le jao</p>
      <p className="mt-1 max-w-[17rem] text-[9px] leading-snug text-gray-400">
        PDF upload karo, 20 second mein score, strengths, weaknesses aur improvements hasil karo.
      </p>
      <div className="mt-3 w-full max-w-[17rem] rounded-xl border-2 border-dashed border-white/15 p-3">
        <p className="text-base">📄</p>
        <p className="text-[10px] font-medium">CV yahan drag &amp; drop karo ya click karo</p>
        <p className="text-[9px] text-gray-500">Sirf PDF • Max 5MB</p>
      </div>
      <div className="mt-2 w-full max-w-[17rem] rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-left text-[9px] text-gray-500">
        e.g. Backend Developer
      </div>
      <div className="mt-2 w-full max-w-[17rem] rounded-lg bg-violet-500 py-1.5 text-[10px] font-semibold">🚀 Analyze My CV</div>
    </div>
  );
}