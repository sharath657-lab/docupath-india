import type { PassportAnswers, PassportGuideData } from "../types";

export const defaultPassportAnswers: PassportAnswers = {
  applicationType: "fresh",
  applicantCategory: "adult",
  processingType: "normal",
  mismatch: "none",
  hasAddressProof: true,
  hasLegalConcern: false,
};

export const passportIndiaData: PassportGuideData = {
  processName: "Passport India",
  jurisdiction: "India",
  lastVerified: "16 July 2026",
  disclaimer:
    "Requirements can change. Always verify final document requirements on the official Passport Seva Document Advisor before appointment.",
  baseDocuments: [
    {
      id: "address-proof",
      title: "Proof of present address",
      description:
        "Use an accepted, current document showing the address entered in your application.",
      tag: "Essential",
    },
    {
      id: "dob-proof",
      title: "Proof of date of birth",
      description:
        "Carry an accepted document with the same date of birth as the application.",
      tag: "Essential",
    },
    {
      id: "identity-proof",
      title: "Identity proof, if applicable",
      description:
        "Keep an accepted photo identity document available where your application category requires it.",
      tag: "Conditional",
    },
    {
      id: "originals-copies",
      title: "Originals + one self-attested photocopy set",
      description:
        "Carry every supporting document in original, with one self-attested photocopy set.",
      tag: "Important",
    },
  ],
  steps: [
    {
      id: "account",
      title: "Register or log in",
      description:
        "Use the official Passport Seva portal and select the RPO for your current residential address.",
    },
    {
      id: "application",
      title: "Complete the application",
      description:
        "Choose fresh or reissue, fill every detail carefully, review it, and submit to generate the ARN.",
    },
    {
      id: "appointment",
      title: "Pay and schedule",
      description:
        "Pay the applicable fee and book an available appointment under the selected Normal or Tatkaal quota.",
    },
    {
      id: "visit",
      title: "Visit the PSK / RPO",
      description:
        "Attend the booked centre with your appointment details, original documents, and self-attested copies.",
    },
    {
      id: "police",
      title: "Complete police verification",
      description:
        "Police verification may be required depending on the application and the Passport Office decision.",
    },
    {
      id: "track",
      title: "Track the application",
      description:
        "Use your file number and date of birth on Passport Seva to monitor the current status.",
    },
  ],
  sources: [
    {
      title: "Passport Seva official portal",
      description: "Official starting point for Indian passport services.",
      url: "https://www.passportindia.gov.in/psp/",
      domain: "passportindia.gov.in",
    },
    {
      title: "Passport Seva Document Advisor",
      description: "Check the final document list for your exact application case.",
      url: "https://www.passportindia.gov.in/psp/docAdvisor/reissuePassport",
      domain: "passportindia.gov.in",
    },
    {
      title: "Apply and schedule appointment",
      description: "Official application, payment, and appointment guidance.",
      url: "https://passportindia.gov.in/psp/apply",
      domain: "passportindia.gov.in",
    },
    {
      title: "MEA Passport Matters",
      description: "Ministry of External Affairs passport policy reference.",
      url: "https://www.mea.gov.in/passport-matters.htm",
      domain: "mea.gov.in",
    },
  ],
};
