import type { GalleryCase } from "./types";

// 14 real before/after cases from /patient-resources/gallery/. The live site publishes no captions,
// so labels are neutral ("Case N") rather than naming a treatment we can't verify.
const g = (n: number, suffix = "") => `/images/gallery/case-${n}-${suffix}`;

export const galleryCases: GalleryCase[] = [
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => ({
    id: n,
    label: `Case ${n}`,
    before: g(n, "before.webp"),
    after: g(n, "after.webp"),
  })),
  { id: 13, label: "Case 13", before: g(13, "before-a.webp"), after: g(13, "after-a.webp"), before2: g(13, "before-b.webp"), after2: g(13, "after-b.webp") },
  { id: 14, label: "Case 14", before: g(14, "before-a.webp"), after: g(14, "after-a.webp"), before2: g(14, "before-b.webp"), after2: g(14, "after-b.webp") },
];

export const homepageCases = galleryCases.slice(0, 6);
