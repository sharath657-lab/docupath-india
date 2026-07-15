import type { OfficialSource } from "../types";

export function OfficialSources({ sources }: { sources: OfficialSource[] }) {
  return (
    <section className="guide-card" aria-labelledby="sources-title">
      <div className="section-heading">
        <span className="section-icon bg-indigo-50 text-indigo-700">↗</span>
        <div>
          <h2 id="sources-title">Official sources</h2>
          <p>Government references for final verification</p>
        </div>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {sources.map((source) => (
          <a
            key={source.title}
            href={source.url}
            target="_blank"
            rel="noreferrer"
            className="group rounded-2xl border border-indigo-100 bg-indigo-50/35 p-5 transition hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-white hover:shadow-md hover:shadow-indigo-100/60"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="rounded-md bg-white px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-indigo-700 ring-1 ring-indigo-100">
                Official
              </span>
              <span className="text-slate-300 transition group-hover:text-indigo-600" aria-hidden="true">↗</span>
            </div>
            <h3 className="mt-3 text-base font-bold text-slate-950">{source.title}</h3>
            <p className="mt-1.5 text-sm leading-6 text-slate-700">{source.description}</p>
            <p className="mt-3 text-xs leading-5 text-slate-500">Check this source before your appointment.</p>
            <div className="mt-4 flex items-center justify-between gap-3 border-t border-indigo-100 pt-3">
              <span className="text-xs font-semibold text-slate-500">{source.domain}</span>
              <span className="text-xs font-bold text-indigo-700">Open official source</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
