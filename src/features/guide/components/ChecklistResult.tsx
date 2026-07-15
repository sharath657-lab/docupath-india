import type { GeneratedPassportGuide, PassportAnswers } from "../types";
import { OfficialSources } from "./OfficialSources";
import { RiskWarnings } from "./RiskWarnings";

interface ChecklistResultProps {
  guide: GeneratedPassportGuide;
  answers: PassportAnswers;
  checkedDocuments: Record<string, boolean>;
  onToggleDocument: (id: string) => void;
  onCopy: () => void;
  copied: boolean;
}

const summaryLabels = {
  applicationType: { fresh: "Fresh passport", reissue: "Reissue passport" },
  applicantCategory: { adult: "Adult", minor: "Minor", senior: "Senior citizen" },
  processingType: { normal: "Normal", tatkaal: "Tatkaal" },
  mismatch: {
    none: "No mismatch",
    name: "Name mismatch",
    dob: "DOB mismatch",
    address: "Address mismatch",
    multiple: "Multiple mismatches",
  },
} as const;

export function ChecklistResult({
  guide,
  answers,
  checkedDocuments,
  onToggleDocument,
  onCopy,
  copied,
}: ChecklistResultProps) {
  const completed = guide.documents.filter((document) => checkedDocuments[document.id]).length;
  const progress = Math.round((completed / guide.documents.length) * 100);
  const summary = [
    ["Application type", summaryLabels.applicationType[answers.applicationType]],
    ["Applicant category", summaryLabels.applicantCategory[answers.applicantCategory]],
    ["Processing type", summaryLabels.processingType[answers.processingType]],
    ["Mismatch status", summaryLabels.mismatch[answers.mismatch]],
    ["Address proof", answers.hasAddressProof ? "Available" : "Not available"],
    ["Legal / court concern", answers.hasLegalConcern ? "Yes" : "No"],
  ];

  return (
    <div className="min-w-0 space-y-5">
      <section className="overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#172554_0%,#312e81_55%,#4338ca_100%)] p-6 text-white shadow-xl shadow-indigo-200/60 sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-indigo-100">
              <span>Personal guide</span><span className="size-1 rounded-full bg-emerald-400" />
              <span>Last verified {guide.lastVerified}</span>
            </div>
            <h1 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">{guide.title}</h1>
            <p className="mt-2 text-base text-indigo-100">{guide.summary}</p>
          </div>
          <button
            type="button"
            onClick={onCopy}
            className={`inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold shadow-lg transition focus:outline-none focus:ring-2 focus:ring-white/70 ${copied ? "bg-emerald-400 text-emerald-950" : "bg-white text-indigo-800 hover:bg-indigo-50"}`}
          >
            <span aria-hidden="true">{copied ? "OK" : "Copy"}</span>
            <span aria-live="polite">{copied ? "Checklist copied" : "Copy checklist"}</span>
          </button>
        </div>

        <div className="mt-7 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold">
            <span>Document readiness</span>
            <span>{completed} of {guide.documents.length} ready <span className="text-indigo-200">({progress}%)</span></span>
          </div>
          <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-950/30" aria-label={`${progress}% of documents ready`}>
            <div className="h-full rounded-full bg-emerald-400 transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </section>

      <aside className="rounded-2xl border border-blue-200 bg-blue-50 p-4 shadow-sm sm:p-5" aria-label="Important preparation note">
        <div className="flex gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-blue-600 text-sm font-black text-white">i</span>
          <div>
            <h2 className="text-sm font-bold text-blue-950">Prepare with confidence. Verify with the official source.</h2>
            <p className="mt-1 text-sm leading-6 text-blue-900/85">DocuPath helps you prepare, but final document requirements must be verified on the official Passport Seva portal before your appointment.</p>
          </div>
        </div>
      </aside>

      <section className="guide-card" aria-labelledby="summary-title">
        <div className="section-heading">
          <span className="section-icon bg-indigo-50 text-indigo-700">01</span>
          <div>
            <h2 id="summary-title">Your application summary</h2>
            <p>Answers currently shaping this guide</p>
          </div>
        </div>
        <dl className="mt-5 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
          {summary.map(([label, value]) => (
            <div key={label} className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3">
              <dt className="text-xs font-semibold text-slate-500">{label}</dt>
              <dd className="mt-1 text-sm font-bold text-slate-950">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="grid min-w-0 gap-5 xl:grid-cols-[1.06fr_0.94fr]">
        <section className="guide-card min-w-0" aria-labelledby="documents-title">
          <div className="section-heading">
            <span className="section-icon bg-emerald-50 text-emerald-700">02</span>
            <div>
              <h2 id="documents-title">Required documents</h2>
              <p>Tick each item as you prepare it</p>
            </div>
          </div>
          <div className="mt-5 space-y-2.5">
            {guide.documents.map((document) => {
              const checked = Boolean(checkedDocuments[document.id]);
              return (
                <label key={document.id} className={`group flex cursor-pointer gap-3 rounded-2xl border p-4 transition ${checked ? "border-emerald-200 bg-emerald-50/50" : "border-slate-200 bg-white hover:border-indigo-200 hover:bg-indigo-50/20"}`}>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleDocument(document.id)}
                    className="peer sr-only"
                  />
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-lg border-2 border-slate-300 text-xs font-black text-transparent transition peer-checked:border-emerald-500 peer-checked:bg-emerald-500 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-400 peer-focus-visible:ring-offset-2">OK</span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className={`text-base font-bold leading-6 transition ${checked ? "text-slate-500 line-through" : "text-slate-950"}`}>{document.title}</span>
                      {document.tag && <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600">{document.tag}</span>}
                    </span>
                    <span className="mt-1.5 block text-sm leading-6 text-slate-700">{document.description}</span>
                  </span>
                </label>
              );
            })}
          </div>
        </section>

        <section className="guide-card min-w-0" aria-labelledby="steps-title">
          <div className="section-heading">
            <span className="section-icon bg-blue-50 text-blue-700">03</span>
            <div>
              <h2 id="steps-title">Step-by-step process</h2>
              <p>From account setup to status tracking</p>
            </div>
          </div>
          <ol className="mt-5 space-y-3">
            {guide.steps.map((step, index) => (
              <li key={step.id} className="flex gap-3 rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-indigo-100 text-sm font-black text-indigo-800">{index + 1}</span>
                <div className="min-w-0 pt-0.5">
                  <h3 className="text-base font-bold text-slate-950">{step.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-700">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <RiskWarnings warnings={guide.warnings} />
      <OfficialSources sources={guide.sources} />

      <aside className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex gap-3">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-slate-100 text-sm font-black text-slate-700">i</span>
          <div>
            <h2 className="text-sm font-bold text-slate-950">Informational planning aid</h2>
            <p className="mt-1 text-sm leading-6 text-slate-700">{guide.disclaimer}</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">DocuPath does not provide legal advice, guarantee approval, or replace a decision by Passport Seva, the RPO, PSK, police, or a court.</p>
          </div>
        </div>
      </aside>
    </div>
  );
}
