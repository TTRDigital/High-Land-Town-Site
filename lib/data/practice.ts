import type { Practice } from "./types";

export const practice: Practice = {
  name: "Highlandtown Dental Group",
  legalName: "Highlandtown Dental Group",
  tagline: "Comfort. Clarity. Lasting Results.",
  phone: "410-327-5488",
  phoneHref: "tel:410-327-5488",
  address: {
    street: "3715 Eastern Avenue",
    city: "Baltimore",
    region: "Maryland",
    regionShort: "MD",
    postalCode: "21224",
    country: "US",
  },
  geo: { lat: 39.2864299, lng: -76.5659933 },
  mapsUrl: "https://maps.app.goo.gl/M9hbMtqzcucqvMQYA",
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d12352.304007597628!2d-76.5659348!3d39.2865269!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c804095856f5b9%3A0x1cb94dd37739953a!2sHighlandtown%20Dental%20Group!5e0!3m2!1sen!2sus!4v1708364528961!5m2!1sen!2sus",
  hours: [
    { day: "Monday", open: "09:00", close: "18:00", label: "9:00 a.m. – 6:00 p.m." },
    { day: "Tuesday", open: "09:00", close: "18:00", label: "9:00 a.m. – 6:00 p.m." },
    { day: "Wednesday", open: "09:00", close: "18:00", label: "9:00 a.m. – 6:00 p.m." },
    { day: "Thursday", open: "09:00", close: "18:00", label: "9:00 a.m. – 6:00 p.m." },
    { day: "Friday", open: "09:00", close: "17:00", label: "9:00 a.m. – 5:00 p.m." },
    { day: "Saturday", open: null, close: null, label: "Closed" },
    { day: "Sunday", open: null, close: null, label: "Closed" },
  ],
  social: {
    facebook: "https://www.facebook.com/highlandtowndentalgroup/",
    instagram: "https://www.instagram.com/highlandtowndentalgroup/",
    twitter: "https://twitter.com/highlandtowndg",
  },
  rating: { value: 4.8, count: 822, source: "Google reviews (as published on the practice's current site)" },
  serviceAreas: ["Canton", "Dundalk", "Essex", "Federal Hill", "Fells Point", "Greektown", "Locust Point", "Rosedale"],
  languages: ["English", "Español"],
  liveSiteUrl: "https://www.highlandtowndentalgroup.com",
  logo: "/images/brand/logo.png",
};

export const fullAddress = `${practice.address.street}, ${practice.address.city}, ${practice.address.regionShort} ${practice.address.postalCode}`;

export const hoursSummary = "Mon–Thu 9 a.m.–6 p.m. · Fri 9 a.m.–5 p.m.";
