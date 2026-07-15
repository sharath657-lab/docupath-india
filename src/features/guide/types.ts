export type ApplicationType = "fresh" | "reissue";
export type ApplicantCategory = "adult" | "minor" | "senior";
export type ProcessingType = "normal" | "tatkaal";
export type MismatchType =
  | "none"
  | "name"
  | "dob"
  | "address"
  | "multiple";

export interface PassportAnswers {
  applicationType: ApplicationType;
  applicantCategory: ApplicantCategory;
  processingType: ProcessingType;
  mismatch: MismatchType;
  hasAddressProof: boolean;
  hasLegalConcern: boolean;
}

export interface GuideDocument {
  id: string;
  title: string;
  description: string;
  tag?: "Essential" | "Conditional" | "Important";
}

export interface GuideStep {
  id: string;
  title: string;
  description: string;
}

export interface RiskWarning {
  id: string;
  title: string;
  description: string;
  severity: "attention" | "high";
}

export interface OfficialSource {
  title: string;
  description: string;
  url: string;
  domain: string;
}

export interface PassportGuideData {
  processName: string;
  jurisdiction: string;
  lastVerified: string;
  baseDocuments: GuideDocument[];
  steps: GuideStep[];
  sources: OfficialSource[];
  disclaimer: string;
}

export interface GeneratedPassportGuide {
  title: string;
  summary: string;
  documents: GuideDocument[];
  steps: GuideStep[];
  warnings: RiskWarning[];
  sources: OfficialSource[];
  lastVerified: string;
  disclaimer: string;
}
