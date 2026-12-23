// Miniature of the Hospital Management admin dashboard (blue sidebar, stat cards).
// Menu and card names come from the project's own routes and views.
const menu = ["Dashboard", "Departments", "Doctors", "Patients", "Appointments", "Prescriptions", "Billings", "Medicines"];
const cards = ["Departments", "Doctors", "Patients", "Appointments"];

export default function HospitalPreview() {
  return (
    <div className="flex h-full w-full bg-[#edf2f7] text-[#1f2937]" role="img" aria-label="Hospital Management dashboard">
      <aside className="w-[34%] max-w-[8.5rem] shrink-0 bg-[#0d4b8f] p-2.5 text-white">
        <p className="border-b border-white/15 pb-2 text-[8px] font-bold leading-tight">
          Hospital <span className="text-[#ffc107]">Management</span> System
        </p>
        <ul className="mt-2 space-y-1.5 text-[8px]">
          {menu.map((m, i) => (
            <li key={m} className={`rounded px-1.5 py-1 ${i === 0 ? "bg-white/15 font-semibold" : "text-white/80"}`}>{m}</li>
          ))}
        </ul>
      </aside>
      <div className="flex-1 overflow-hidden p-3">
        <p className="text-[11px] font-bold">Dashboard</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {cards.map((c) => (
            <div key={c} className="rounded-md bg-white p-2 shadow-sm">
              <p className="text-[8px] font-semibold">{c}</p>
              <div className="mt-1 h-2.5 w-8 rounded bg-[#0d4b8f]/20" />
              <p className="mt-1 text-[7px] text-gray-500">Total {c}</p>
              <p className="mt-1 text-[7px] font-medium text-[#0d4b8f]">View All</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}