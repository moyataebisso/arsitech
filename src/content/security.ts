export type SecurityOffer = {
  name: string;
  price: string;
  body: string;
  note?: string;
};

export type ProcessStep = {
  step: "Check" | "Fix" | "Protect";
  body: string;
};

export type ResponseTime = {
  category: string;
  body: string;
};

export type FaqItem = {
  q: string;
  a: string;
};

export type CaseStudy = {
  title: string;
  body: string;
};

export type ReadinessOption = string;

export type ReadinessQuestion = {
  id: string;
  question: string;
  options: ReadinessOption[];
  followUp?: { label: string; placeholder?: string };
};

export const securityOffers: SecurityOffer[] = [
  {
    name: "Security Readiness Check",
    price: "$750 (1–10 staff) · $1,250 (11–25 staff)",
    body:
      "About one week. We review your Microsoft 365 or Google Workspace setup (multi-factor sign-in, admin roles, mail forwarding rules, sign-in logs), check every computer (encryption, antivirus, updates, admin rights), test a backup restore, check your email domain (SPF, DKIM, DMARC), and scan your internet-facing systems with your written permission. You get a written report with ranked findings, matched to your insurance questionnaire and the rules you fall under, plus a priced fix plan.",
    note:
      "Credited to your first month if you start a plan within 30 days.",
  },
  {
    name: "Managed IT + Security: Essentials",
    price: "$90/user/month · $450/month minimum",
    body:
      "Help desk, device management, enforced multi-factor sign-in, managed endpoint protection, updates, backup monitoring and a quarterly review.",
  },
  {
    name: "Managed IT + Security: Compliance",
    price: "$135/user/month · $750/month minimum",
    body:
      "Everything in Essentials, plus your named Security Officer (HIPAA) or Qualified Individual (FTC Safeguards), an annual risk assessment, written policies, staff training, an insurance evidence binder, and a managed website.",
  },
  {
    name: "Tech Rescue",
    price: "$95/hr remote · $125/hr onsite",
    body:
      "Fixes, resets, malware cleanup and new-computer setup for business clients, under our no-fix-no-fee terms.",
  },
  {
    name: "Incident Response",
    price: "$250/hr · plan clients first",
    body:
      "Containment, investigation, documentation, and support with your attorney and insurer.",
  },
];

export const softwareLicensingNote =
  "Software licenses (Microsoft 365, security and backup tools) are billed separately at cost.";

export const process: ProcessStep[] = [
  {
    step: "Check",
    body:
      "A one-week Security Readiness Check and a written report: what's at risk, ranked, and what it costs to fix.",
  },
  {
    step: "Fix",
    body:
      "We close the gaps: multi-factor sign-in, encrypted and managed laptops, working backups, cleaned-up admin rights.",
  },
  {
    step: "Protect",
    body:
      "A monthly plan keeps it that way, with help desk support and a quarterly review.",
  },
];

export const responseTimes: ResponseTime[] = [
  {
    category: "Security incident",
    body:
      "Acknowledged within 2 hours, 7 am–10 pm every day; containment starts the same day.",
  },
  { category: "System down", body: "Same business day." },
  { category: "Routine request", body: "Next business day." },
  {
    category: "Onsite visit",
    body: "Scheduled within 3 business days; evenings and Saturdays available.",
  },
];

export const noFixNoFee: string[] = [
  "Remote diagnosis is free, and we quote a price before any repair work.",
  "If we can't fix the problem, you pay no labor.",
  "Onsite visits have a $50 trip fee, credited to the repair. It is the only charge if you decline the quoted fix.",
  "Parts, licenses and replacement hardware are billed only with your approval.",
  "Data recovery is never guaranteed.",
  "Business computers only. We don't service home devices.",
];

export const securityFaq: FaqItem[] = [
  {
    q: "Will you test our systems without permission?",
    a: "Never. Every scan needs a signed authorization from the owner that names the systems, dates and limits.",
  },
  {
    q: "Are you available around the clock?",
    a: "Security incidents are acknowledged within 2 hours, 7 am–10 pm every day. Routine requests are handled the next business day.",
  },
  {
    q: "Can you guarantee we'll get cyber insurance?",
    a: "No one can promise an underwriting decision. We put in place the controls carriers ask about and document the evidence for your application.",
  },
  {
    q: "Do you fix home computers?",
    a: "No. We work with businesses only.",
  },
  {
    q: "What if you can't fix it?",
    a: "Then you don't pay for the labor. Our no-fix-no-fee terms are written out on this page.",
  },
];

export const caseStudies: CaseStudy[] = [
  {
    title:
      "Phishing attack contained the same day at a Minnesota assisted living provider",
    body:
      "An outside contact's email account was compromised and used to send staff a link that installed a remote-access tool. A staff member reported it within about 30 minutes. That day, we locked the affected accounts, reset passwords and multi-factor sign-in, removed excess admin rights, and cut off an email recovery path the attacker could have used. We then analyzed the device logs, imaged and rebuilt the laptop, documented everything for the compliance file, and supported the client's legal review.",
  },
  {
    title: "Microsoft 365 and device security for a licensed care provider",
    body:
      "Business email moved onto the company's own domain, multi-factor sign-in, company-managed laptops with full-disk encryption, a written security risk analysis on the federal HHS tool, and signed vendor agreements.",
  },
];

export const workDelivered: string[] = [
  "Microsoft 365, Entra ID and Intune setup for a licensed care provider",
  "Windows 11 Pro upgrades and BitLocker full-disk encryption",
  "HIPAA Security Risk Analysis on the HHS OCR SRA Tool",
  "Business Associate Agreement, master services agreement and service plan for a HIPAA-covered client",
  "Email migration to a company domain and retirement of a legacy hosting account",
  "Same-day phishing incident containment, forensic review and device rebuild",
  "Websites and platforms for restaurants, home care agencies, a CPR training company and a student transportation company",
];

export const ownPlatformsLine =
  "We run the same security checks on our own platforms that we run for clients.";

export const readinessQuestions: ReadinessQuestion[] = [
  {
    id: "staffCount",
    question: "How many people use computers or email for work?",
    options: ["1–5", "6–10", "11–25", "25+"],
  },
  {
    id: "emailPlatform",
    question: "Email platform?",
    options: ["Microsoft 365", "Google Workspace", "Other", "Not sure"],
  },
  {
    id: "mfaRequired",
    question: "Is multi-factor sign-in required on every email account?",
    options: ["Yes", "Some", "No", "Not sure"],
  },
  {
    id: "adminForDaily",
    question: "Do staff use admin accounts for daily work?",
    options: ["Yes", "No", "Not sure"],
  },
  {
    id: "encryption",
    question: "Are all laptops encrypted?",
    options: ["Yes", "Some", "No", "Not sure"],
  },
  {
    id: "endpoint",
    question: "Antivirus or endpoint protection on every computer?",
    options: ["Yes", "Some", "No", "Not sure"],
  },
  {
    id: "backupRestore",
    question: "When did you last test restoring a backup?",
    options: ["Last 3 months", "Last year", "Never", "Not sure"],
  },
  {
    id: "incidentPlan",
    question: "Do you have a written incident response plan?",
    options: ["Yes", "No", "Not sure"],
  },
  {
    id: "cyberInsurance",
    question: "Do you carry cyber insurance?",
    options: ["Yes", "No", "Not sure"],
    followUp: {
      label: "Optional: renewal month",
      placeholder: "e.g. March",
    },
  },
  {
    id: "rules",
    question: "Which rules apply to you?",
    options: [
      "HIPAA",
      "FTC Safeguards for tax or accounting",
      "Neither",
      "Not sure",
    ],
  },
];
