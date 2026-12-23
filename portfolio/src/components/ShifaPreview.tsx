// Miniature of the ShifaLink backoffice dashboard (green sidebar, stat cards, revenue chart).
// Menu names and card labels are taken from the project's own dashboard screen.
const groups: { label: string; items: string[] }[] = [
  { label: "Overview", items: ["Dashboard"] },
  { label: "Platform", items: ["Tenants", "Subscriptions", "Plans"] },
  { label: "Access", items: ["Roles and permissions"] },
  { label: "System", items: ["Notices", "Settings", "Audit log"] },
];

const stats = [
  { value: "8", label: "Businesses on ShifaLink", dark: true },
  { value: "Rs 27,500", label: "Monthly recurring revenue" },
  { value: "Rs 0", label: "Unpaid invoices", amber: true },
  { value: "Rs 57,500", label: "Collected this month" },
];

export default function ShifaPreview() {
  return (
    <div className="flex h-full w-full bg-[#e8efec] text-[#0f2a22]" role="img" aria-label="ShifaLink backoffice dashboard">
      <aside className="w-[30%] max-w-[8.5rem] shrink-0 overflow-hidden bg-[#0b3d2e] p-2.5 text-white">
        <p className="flex items-center gap-1.5 text-[10px] font-bold">
          <span className="flex h-4 w-4 items-center justify-center rounded bg-[#1fb58f] text-[10px] leading-none">+</span>
          ShifaLink
        </p>
        {groups.map((g) => (
          <div key={g.label} className="mt-2.5">
            <p className="text-[6px] font-medium uppercase tracking-wide text-white/50">{g.label}</p>
            <ul className="mt-1 space-y-0.5 text-[8px]">
              {g.items.map((m) => (
                <li key={m} className={`rounded px-1.5 py-1 ${m === "Dashboard" ? "bg-white/15 font-semibold" : "text-white/80"}`}>{m}</li>
              ))}
            </ul>
          </div>
        ))}
      </aside>

      <div className="flex-1 overflow-hidden p-3">
        <p className="text-[11px] font-bold">Dashboard</p>
        <div className="mt-2 grid grid-cols-2 gap-1.5">
          {stats.map((s) => (
            <div
              key={s.label}
              className={`rounded-md border-t-2 p-2 shadow-sm ${
                s.dark ? "border-[#1fb58f] bg-[#0b3d2e] text-white" : s.amber ? "border-[#d99a00] bg-white" : "border-[#0b6b52] bg-white"
              }`}
            >
              <p className="text-[11px] font-bold leading-none">{s.value}</p>
              <p className={`mt-1 text-[7px] leading-tight ${s.dark ? "text-white/75" : "text-gray-500"}`}>{s.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-2 rounded-md bg-white p-2 shadow-sm">
          <p className="text-[8px] font-semibold">Revenue</p>
          <svg viewBox="0 0 160 44" className="mt-1 h-10 w-full" aria-hidden>
            <path d="M0 40 L112 40 L152 6 L152 44 L0 44 Z" fill="#2563eb" opacity="0.1" />
            <path d="M0 40 L112 40 L152 6" fill="none" stroke="#2563eb" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}