import { passportIndiaData } from "../data/passportIndia";
import type {
  GeneratedPassportGuide,
  GuideDocument,
  PassportAnswers,
  RiskWarning,
} from "../types";

const applicationLabels = { fresh: "Fresh", reissue: "Reissue" } as const;
const categoryLabels = {
  adult: "adult",
  minor: "minor",
  senior: "senior citizen",
} as const;
const processingLabels = { normal: "Normal", tatkaal: "Tatkaal" } as const;

export function generatePassportGuide(
  answers: PassportAnswers,
): GeneratedPassportGuide {
  const documents: GuideDocument[] = [...passportIndiaData.baseDocuments];
  const warnings: RiskWarning[] = [];

  if (answers.applicationType === "reissue") {
    documents.splice(3, 0, {
      id: "old-passport",
      title: "Existing / old passport",
      description:
        "Carry the original previous passport and self-attested copies of the pages requested by the Document Advisor.",
      tag: "Essential",
    });
    warnings.push({
      id: "reissue-old-passport",
      title: "Old passport required for reissue",
      description:
        "Bring your existing or most recent passport in original, with the self-attested page copies specified by the official Document Advisor.",
      severity: "attention",
    });
  }

  if (answers.applicantCategory === "minor") {
    documents.splice(3, 0, {
      id: "parent-documents",
      title: "Parent or guardian documents",
      description:
        "Keep parent/guardian identity, address, passport and consent/declaration documents relevant to the minor's case.",
      tag: "Essential",
    });
    warnings.push({
      id: "minor-consent",
      title: "Parent or guardian documents",
      description:
        "A minor application may require parent or guardian identity, passport copies, address proof, and the applicable consent or declaration.",
      severity: "attention",
    });
  }

  if (answers.mismatch !== "none") {
    documents.splice(documents.length - 1, 0, {
      id: "mismatch-support",
      title: "Supporting proof for the mismatch",
      description:
        "Carry records that consistently support the correct name, date of birth, or address, plus any declaration the official advisor specifies.",
      tag: "Important",
    });
  }

  if (!answers.hasAddressProof) {
    warnings.push({
      id: "missing-address-proof",
      title: "Present address proof is not ready",
      description:
        "Missing accepted present-address proof may affect police verification and appointment readiness. Check the Document Advisor before paying or booking.",
      severity: "high",
    });
  }

  if (answers.mismatch === "name" || answers.mismatch === "multiple") {
    warnings.push({
      id: "name-mismatch",
      title: "Name or surname mismatch",
      description:
        "Depending on the case, you may need proof of name change, a Gazette notification, affidavit, or newspaper publication. Verify the exact official route before applying.",
      severity: "attention",
    });
  }

  if (answers.mismatch === "dob" || answers.mismatch === "multiple") {
    warnings.push({
      id: "dob-mismatch",
      title: "Date of birth mismatch",
      description:
        "You may need to correct the record or provide supporting proof before the passport appointment. Confirm the official requirements for your case before submitting.",
      severity: "high",
    });
  }

  if (answers.mismatch === "address" || answers.mismatch === "multiple") {
    warnings.push({
      id: "address-mismatch",
      title: "Address mismatch",
      description:
        "An inconsistent present address may affect police verification and appointment readiness. Use accurate, current details and accepted proof throughout.",
      severity: "attention",
    });
  }

  if (answers.processingType === "tatkaal") {
    documents.splice(documents.length - 1, 0, {
      id: "tatkaal-support",
      title: "Tatkaal supporting documents",
      description:
        "Check current Tatkaal eligibility, undertaking, and document rules for this application before booking.",
      tag: "Important",
    });
    warnings.push({
      id: "tatkaal",
      title: "Tatkaal has additional scrutiny",
      description:
        "Stricter document scrutiny may apply under Tatkaal. Confirm current eligibility, undertaking, and supporting-document rules before booking.",
      severity: "attention",
    });
  }

  if (answers.hasLegalConcern) {
    documents.splice(documents.length - 1, 0, {
      id: "legal-support",
      title: "Case-related records or declarations",
      description:
        "Keep relevant orders, permissions, case details, or declarations available only as directed by the competent authority.",
      tag: "Important",
    });
    warnings.push({
      id: "legal-concern",
      title: "Legal, police, or court concern",
      description:
        "Verify the official rules, declarations, permissions, and case-specific requirements with Passport Seva or the competent authority before applying.",
      severity: "high",
    });
  }

  warnings.push({
    id: "local-office",
    title: "Local requirements may differ",
    description:
      "Your jurisdictional Passport Office may request additional documents after reviewing the application.",
    severity: "attention",
  });

  return {
    title: `${applicationLabels[answers.applicationType]} passport guide`,
    summary: `${processingLabels[answers.processingType]} processing · ${categoryLabels[answers.applicantCategory]} applicant`,
    documents,
    steps: passportIndiaData.steps,
    warnings,
    sources: passportIndiaData.sources,
    lastVerified: passportIndiaData.lastVerified,
    disclaimer: passportIndiaData.disclaimer,
  };
}

export function formatGuideForClipboard(guide: GeneratedPassportGuide): string {
  return [
    `DOCUPATH INDIA — ${guide.title.toUpperCase()}`,
    guide.summary,
    `Last verified: ${guide.lastVerified}`,
    "",
    "REQUIRED DOCUMENTS",
    ...guide.documents.map((document) => `□ ${document.title} — ${document.description}`),
    "",
    "PROCESS",
    ...guide.steps.map((step, index) => `${index + 1}. ${step.title} — ${step.description}`),
    "",
    "RISK WARNINGS",
    ...guide.warnings.map((warning) => `• ${warning.title} — ${warning.description}`),
    "",
    "OFFICIAL SOURCES",
    ...guide.sources.map((source) => `• ${source.title}: ${source.url}`),
    "",
    guide.disclaimer,
    "This guide is an informational planning aid, not legal or final government advice.",
  ].join("\n");
}
