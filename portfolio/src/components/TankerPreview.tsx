// A simplified drawing of the TankerTrust dashboard (sections: Dashboard, Companies, Subscriptions).
// Replace it with a real screenshot any time by giving the project an image in data.ts.
const menu = ["Dashboard", "Companies", "Subscriptions"];
const cards = ["Companies", "Subscriptions", "Deliveries"];

export default function TankerPreview() {
  return (
    <div className="flex h-full w-full bg-[#f4f7fb] text-[#0f172a]" role="img" aria-label="TankerTrust dashboard">
      <aside className="w-[32%] max-w-[8rem] shrink-0 bg-[#1d4ed8] p-2.5 text-white">
        <p className="border-b border-white/20 pb-2 text-[10px] font-bold">TankerTrust</p>
        <ul className="mt-2 space-y-1.5 text-[8px]">
          {menu.map((m, i) => (
            <li key={m} className={`rounded px-1.5 py-1 ${i === 0 ? "bg-white/20 font-semibold" : "text-white/80"}`}>{m}</li>
          ))}
        </ul>
      </aside>
      <div className="flex-1 overflow-hidden p-3">
        <p className="text-[11px] font-bold">Dashboard</p>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {cards.map((c) => (
            <div key={c} className="rounded-md bg-white p-2 shadow-sm">
              <div className="h-2.5 w-6 rounded bg-[#1d4ed8]/25" />
              <p className="mt-1.5 text-[7px] text-gray-500">{c}</p>
            </div>
          ))}
        </div>
        <div className="mt-2 rounded-md bg-white p-2 shadow-sm">
          <p className="text-[8px] font-semibold">Recent subscriptions</p>
          {[0, 1, 2].map((n) => (
            <div key={n} className="mt-1.5 flex items-center justify-between">
              <div className="h-1.5 w-16 rounded bg-gray-200" />
              <div className="h-1.5 w-8 rounded bg-[#1d4ed8]/30" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}