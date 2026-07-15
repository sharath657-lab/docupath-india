import type { RiskWarning } from "../types";

export function RiskWarnings({ warnings }: { warnings: RiskWarning[] }) {
  return (
    <section className="guide-card" aria-labelledby="risk-title">
      <div className="section-heading">
        <span className="section-icon bg-amber-50 text-amber-700">!</span>
        <div>
          <h2 id="risk-title">Things to check</h2>
          <p>{warnings.length} checks based on your answers</p>
        </div>
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {warnings.map((warning) => (
          <div
            key={warning.id}
            className={`rounded-2xl border p-4 ${
              warning.severity === "high"
                ? "border-rose-100 bg-rose-50/60"
                : "border-amber-100 bg-amber-50/60"
            }`}
          >
            <div className="flex gap-3">
              <span className={`mt-1 size-2 shrink-0 rounded-full ${warning.severity === "high" ? "bg-rose-500" : "bg-amber-500"}`} />
              <div>
                <h3 className="text-sm font-bold text-slate-950">{warning.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-700">{warning.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
