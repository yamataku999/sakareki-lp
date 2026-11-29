type Item = { period: string; title: string; note: string };

export default function TimelineCard({ items, disclaimer }: { items: Item[]; disclaimer?: string }) {
  return (
    <div className="w-full rounded-2xl bg-surface p-6 shadow-[0_1px_0_rgba(38,49,61,0.06)] sm:p-8">
      <ol className="relative flex flex-col gap-8 pl-2">
        <div
          aria-hidden="true"
          className="absolute left-[7px] top-3 h-[calc(100%-2rem)] w-[2px] origin-top bg-skylight motion-safe:animate-draw-line"
        />
        {items.map((item) => (
          <li key={item.period} className="relative flex flex-wrap items-baseline gap-x-6 gap-y-1 pl-8">
            <span
              aria-hidden="true"
              className="absolute left-0 top-1.5 size-4 rounded-full border-4 border-surface bg-sky shadow-[0_0_0_1px_rgba(21,157,229,0.25)]"
            />
            <span className="font-display w-20 shrink-0 text-base font-bold text-sky sm:text-lg">
              {item.period}
            </span>
            <span className="text-lg font-bold text-ink sm:text-xl">{item.title}</span>
            <span className="text-sm text-muted sm:text-base">{item.note}</span>
          </li>
        ))}
      </ol>
      {disclaimer ? <p className="mt-6 text-xs text-muted">{disclaimer}</p> : null}
    </div>
  );
}
