"use client";

import { useEffect, useMemo, useState } from "react";
import { defaultPassportAnswers } from "../data/passportIndia";
import type { PassportAnswers } from "../types";
import { formatGuideForClipboard, generatePassportGuide } from "../utils/generatePassportGuide";
import { ChecklistResult } from "./ChecklistResult";
import { ProcessSelector } from "./ProcessSelector";

const STORAGE_KEY = "docupath-passport-india-v1";

interface StoredState {
  answers?: PassportAnswers;
  checkedDocuments?: Record<string, boolean>;
}

const questions = [
  {
    key: "applicationType",
    label: "Application type",
    options: [["fresh", "Fresh passport"], ["reissue", "Reissue passport"]],
  },
  {
    key: "applicantCategory",
    label: "Applicant category",
    options: [["adult", "Adult"], ["minor", "Minor"], ["senior", "Senior citizen"]],
  },
  {
    key: "processingType",
    label: "Processing type",
    options: [["normal", "Normal"], ["tatkaal", "Tatkaal"]],
  },
  {
    key: "mismatch",
    label: "Any mismatch?",
    options: [["none", "No mismatch"], ["name", "Name mismatch"], ["dob", "DOB mismatch"], ["address", "Address mismatch"], ["multiple", "Multiple mismatches"]],
  },
] as const;

export function PassportQuestionnaire() {
  const [answers, setAnswers] = useState<PassportAnswers>(defaultPassportAnswers);
  const [checkedDocuments, setCheckedDocuments] = useState<Record<string, boolean>>({});
  const [hydrated, setHydrated] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as StoredState;
        if (saved.answers) setAnswers(saved.answers);
        if (saved.checkedDocuments) setCheckedDocuments(saved.checkedDocuments);
      }
    } catch {
      // A corrupt or unavailable local value should never block the guide.
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ answers, checkedDocuments }));
  }, [answers, checkedDocuments, hydrated]);

  const guide = useMemo(() => generatePassportGuide(answers), [answers]);

  const setAnswer = <K extends keyof PassportAnswers>(key: K, value: PassportAnswers[K]) => {
    setAnswers((current) => ({ ...current, [key]: value }));
  };

  const copyChecklist = async () => {
    await navigator.clipboard.writeText(formatGuideForClipboard(guide));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen">
      <header className="border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-indigo-600 text-sm font-black text-white shadow-lg shadow-indigo-200">DP</span>
            <div>
              <p className="text-base font-black tracking-tight text-slate-950">DocuPath <span className="text-indigo-600">India</span></p>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Clear documents. Confident next steps.</p>
            </div>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 sm:flex">
            <span className="size-2 rounded-full bg-emerald-500" />
            <span className="text-xs font-semibold text-emerald-800">Saved on this device</span>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1600px] items-start lg:grid-cols-[350px_minmax(0,1fr)]">
        <aside className="border-b border-slate-200 bg-white p-5 sm:p-6 lg:sticky lg:top-0 lg:h-[calc(100vh-73px)] lg:overflow-y-auto lg:border-b-0 lg:border-r lg:p-7">
          <ProcessSelector />
          <div className="my-6 h-px bg-slate-100" />
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Personalize guide</p>
              <p className="mt-1 text-xs text-slate-400">Your guide updates instantly</p>
            </div>
            <span className="text-xs font-bold text-indigo-600">6 questions</span>
          </div>

          <div className="mt-5 space-y-5">
            {questions.map((question, index) => (
              <fieldset key={question.key}>
                <legend className="mb-2.5 flex items-center gap-2 text-xs font-bold text-slate-700">
                  <span className="grid size-5 place-items-center rounded-full bg-slate-100 text-[10px] text-slate-500">{index + 1}</span>
                  {question.label}
                </legend>
                <div className={`grid gap-2 ${question.options.length <= 3 ? "grid-cols-2" : "grid-cols-1"}`}>
                  {question.options.map(([value, label]) => {
                    const selected = answers[question.key] === value;
                    return (
                      <button
                        type="button"
                        key={value}
                        onClick={() => setAnswer(question.key, value as never)}
                        className={`min-h-10 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-1 ${selected ? "border-indigo-500 bg-indigo-50 text-indigo-800 shadow-sm" : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"}`}
                        aria-pressed={selected}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            ))}

            <BinaryQuestion
              number={5}
              label="Current address proof available?"
              value={answers.hasAddressProof}
              onChange={(value) => setAnswer("hasAddressProof", value)}
            />
            <BinaryQuestion
              number={6}
              label="Legal, police, or court case concern?"
              value={answers.hasLegalConcern}
              onChange={(value) => setAnswer("hasLegalConcern", value)}
            />
          </div>

          <button
            type="button"
            onClick={() => {
              setAnswers(defaultPassportAnswers);
              setCheckedDocuments({});
            }}
            className="mt-6 w-full rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-500 transition hover:bg-slate-50 hover:text-slate-800"
          >
            Reset guide
          </button>
        </aside>

        <section className="min-w-0 bg-slate-50/80 p-4 sm:p-6 lg:p-8 xl:p-10">
          <div className="mx-auto max-w-5xl">
            <ChecklistResult
              guide={guide}
              answers={answers}
              checkedDocuments={checkedDocuments}
              onToggleDocument={(id) => setCheckedDocuments((current) => ({ ...current, [id]: !current[id] }))}
              onCopy={copyChecklist}
              copied={copied}
            />
            <footer className="py-8 text-center text-xs text-slate-400">DocuPath India · Passport planning made clearer · No data leaves this device</footer>
          </div>
        </section>
      </div>
    </main>
  );
}

function BinaryQuestion({ number, label, value, onChange }: { number: number; label: string; value: boolean; onChange: (value: boolean) => void }) {
  return (
    <fieldset>
      <legend className="mb-2.5 flex items-center gap-2 text-xs font-bold text-slate-700">
        <span className="grid size-5 place-items-center rounded-full bg-slate-100 text-[10px] text-slate-500">{number}</span>
        {label}
      </legend>
      <div className="grid grid-cols-2 gap-2">
        {[true, false].map((option) => (
          <button
            type="button"
            key={String(option)}
            onClick={() => onChange(option)}
            className={`min-h-10 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-1 ${value === option ? "border-indigo-500 bg-indigo-50 text-indigo-800 shadow-sm" : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"}`}
            aria-pressed={value === option}
          >
            {option ? "Yes" : "No"}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
