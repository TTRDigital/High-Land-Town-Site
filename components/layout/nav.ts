import { categories, services, servicePath, categoryPath } from "@/lib/data";

export type NavItem = { label: string; href: string; children?: { label: string; href: string; description?: string }[] };

export const navItems: NavItem[] = [
  { label: "About", href: "/about-us/" },
  {
    label: "Services",
    href: "/services/",
    children: [
      ...categories.map((c) => ({ label: c.name, href: categoryPath(c), description: c.tagline })),
      ...services.filter((s) => s.category === null).map((s) => ({ label: s.name, href: servicePath(s), description: s.tagline })),
    ],
  },
  {
    label: "Patients",
    href: "/patient-resources/",
    children: [
      { label: "Patient Forms", href: "/patient-resources/patient-forms/" },
      { label: "Financial Options", href: "/patient-resources/financial-options/" },
      { label: "Special Offers", href: "/patient-resources/special-offers/" },
      { label: "Reviews", href: "/patient-resources/reviews/" },
      { label: "Blog", href: "/patient-resources/blog/" },
    ],
  },
  { label: "Gallery", href: "/patient-resources/gallery/" },
  { label: "Contact", href: "/contact-us/" },
];
