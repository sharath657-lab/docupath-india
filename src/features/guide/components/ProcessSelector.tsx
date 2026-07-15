export function ProcessSelector() {
  const comingSoon = [
    { name: "Aadhaar Update", code: "AU" },
    { name: "Visa Checklist", code: "VC" },
    { name: "University Application", code: "UA" },
    { name: "KYC Pack", code: "KY" },
  ];

  return (
    <section aria-labelledby="process-label">
      <div className="mb-3 flex items-center justify-between">
        <h2 id="process-label" className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
          Select process
        </h2>
        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-200">
          Live
        </span>
      </div>
      <button
        type="button"
        className="group flex w-full items-center gap-3 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-3.5 text-left shadow-sm shadow-indigo-100 transition hover:border-indigo-300"
        aria-pressed="true"
      >
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-indigo-600 text-sm font-black text-white shadow-md shadow-indigo-200">
          IN
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-bold text-slate-950">Passport India</span>
          <span className="mt-0.5 block text-xs text-slate-500">Fresh & reissue · All categories</span>
        </span>
        <span aria-hidden="true" className="text-lg text-indigo-500">✓</span>
      </button>
      <div className="mt-3 grid grid-cols-2 gap-2" aria-label="Upcoming processes">
        {comingSoon.map((item) => (
          <div key={item.name} aria-disabled="true" className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 opacity-75">
            <div className="flex items-start gap-2">
              <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-slate-200/80 text-[9px] font-black text-slate-500">{item.code}</span>
              <div className="min-w-0">
                <p className="text-xs font-bold leading-4 text-slate-500">{item.name}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">Coming soon</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
