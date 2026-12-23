export default function SectionHead({ title, note }: { title: string; note?: string }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
      <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {note && <p className="max-w-sm text-sm text-muted">{note}</p>}
    </div>
  );
}