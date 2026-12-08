import type { Provider } from "./types";

// Names, credentials and roles exactly as published on highlandtowndentalgroup.com.
export const team: Provider[] = [
  {
    slug: "salar-barekatain",
    name: "Salar Barekatain",
    credentials: "DDS",
    role: "General Dentist",
    photo: "/images/doctors/dr-salar-barekatain.webp",
    bio: "Dr. Barekatain builds long-term relationships by truly listening. He enjoys getting to know patients and celebrating their life milestones. Believing everyone deserves a healthy, confident smile, he provides comprehensive services tailored to individual needs, with a focus on comfort, clear communication and results that last. He explains options in plain language and designs treatment plans that respect your goals, budget and schedule. Patients appreciate his calm chairside manner and attention to detail.",
  },
  {
    slug: "anil-reddy-manda",
    name: "Anil Reddy Manda",
    credentials: "DMD",
    role: "General Dentist",
    photo: "/images/doctors/dr-anil-reddy-manda.webp",
    bio: "Dr. Manda is dedicated to helping Baltimore patients achieve healthy, confident smiles through individualized care and attention to detail. He takes time to listen, explain and create treatment plans that fit each person's needs, ensuring comfort and clarity every step of the way. His philosophy centers on respect, honesty and gentle techniques that make dental care approachable for everyone, from preventive exams to advanced restorative treatments.",
  },
  {
    slug: "kunhyung-kim",
    name: "Kunhyung Kim",
    credentials: "DMD",
    role: "Endodontist",
    photo: "/images/doctors/dr-kim.webp",
    bio: "Dr. Kim focuses on relieving discomfort and preserving natural teeth through expert endodontic care. His calm and reassuring approach helps patients feel at ease during procedures such as root canal therapy. With advanced training and a focus on precision, he treats even complex cases with efficiency and compassion, using the latest technology to ensure accuracy, comfort and long-term results.",
  },
  {
    slug: "shanar-nasserifar",
    name: "Shanar Nasserifar",
    credentials: "DDS",
    role: "General Dentist",
    photo: "/images/doctors/dr-shanar-nasserifar.webp",
    bio: "Dr. Nasserifar is a caring Baltimore dentist dedicated to helping patients achieve healthy, confident smiles. Her full bio is coming soon.",
    bioIsPlaceholder: true,
  },
];

export const leadDentist = team[0];
