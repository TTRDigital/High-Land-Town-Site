import type { Insurer, Offer } from "./types";

// PPO plans listed on /patient-resources/financial-options/ (verbatim list).
export const insurers: Insurer[] = [
  { name: "Aetna" },
  { name: "Ameritas", logo: "/images/insurance/ameritas.webp" },
  { name: "CareFirst (BlueCross BlueShield)", logo: "/images/insurance/carefirst.webp" },
  { name: "Cigna", logo: "/images/insurance/cigna.webp" },
  { name: "Connection Dental" },
  { name: "Delta Dental", logo: "/images/insurance/deltadental.webp" },
  { name: "DenteMax", logo: "/images/insurance/dentemax.webp" },
  { name: "Dominion National", logo: "/images/insurance/dominionnational.webp" },
  { name: "GEHA", logo: "/images/insurance/geha.webp" },
  { name: "Guardian", logo: "/images/insurance/guardian.webp" },
  { name: "Humana", logo: "/images/insurance/humana.webp" },
  { name: "Lincoln Financial" },
  { name: "MetLife", logo: "/images/insurance/metlife.webp" },
  { name: "United Concordia" },
  { name: "UnitedHealthcare", logo: "/images/insurance/unitedhealthcare.webp" },
  { name: "Sun Life Financial", logo: "/images/insurance/sunlifefinancial.webp" },
];

export const paymentNotes = {
  accepted: "Cash and all major credit cards",
  notAccepted: "Checks are not accepted",
  financing: "CareCredit third-party financing",
  hsaFsa: "HSA and FSA payments accepted; receipts provided for employer reimbursement on request",
  careCreditUrl: "https://www.carecredit.com/",
  careCreditLogo: "/images/insurance/carecredit.svg",
};

// The live site's offers are images that all say "Offer Expires August 31, 2024".
// They are kept here as PLACEHOLDERS so the layout is ready; confirm current offers with the practice before launch.
export const offers: Offer[] = [
  {
    title: "New Patient Special",
    detail: "Comprehensive exam and X-rays for $99",
    terms: "Placeholder: the published offer expired August 31, 2024. Confirm the current new-patient offer with the practice.",
    placeholder: true,
    sourceImage: "/images/offers/new-patient-special.jpg",
  },
  {
    title: "In-Office Teeth Whitening",
    detail: "In-office whitening for $399",
    terms: "Placeholder: new patients only; requires a comprehensive exam and cleaning and a cavity-free check. Published offer expired August 31, 2024.",
    placeholder: true,
    sourceImage: "/images/offers/whitening-special.jpg",
  },
  {
    title: "$500 Off Invisalign®",
    detail: "Free Invisalign consultation with 3D digital scan, flexible payment plans, complimentary whitening on completion",
    terms: "Placeholder: published offer expired August 31, 2024.",
    placeholder: true,
    sourceImage: "/images/offers/invisalign-special.jpg",
  },
];

export const featuredOffer = offers[0];
