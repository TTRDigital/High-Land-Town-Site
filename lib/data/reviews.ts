import type { Review } from "./types";

// Every quote below is published on highlandtowndentalgroup.com (homepage or a service page). None are invented.
export const reviews: Review[] = [
  {
    name: "Joseph",
    rating: 5,
    source: "Homepage review",
    text: "It was a great experience for my first time. Everyone was polite, kind and very professional with everything. I would highly recommend Highlandtown Dental Group to my family and friends.",
  },
  {
    name: "Abdul",
    rating: 5,
    source: "Homepage review",
    text: "My visit was great. Everyone was so welcome and the ladies at the front even helped find me a place nearby to pick up my meds. My check in and check up was great. They explained to me what was being done and what the next step would be.",
  },
  {
    name: "Karlton G.",
    rating: 5,
    source: "Homepage review",
    service: "root-canal-therapy",
    text: "Had a root canal about 10am, left from the dentist office, went to Jummah, went home and the numbness wore off and no pain. They were very professional and I'd recommend Highlandtown Dental Group.",
  },
  {
    name: "Kay L.",
    rating: 5,
    source: "Homepage review",
    text: "My dental hygienist, Elise, was great! She understood my concerns and assured me that Highlandtown Dental Group could help me. She conferred with the doctor and office manager and they built a dental health plan around my specific needs. I rate her 5/5 stars.",
  },
  {
    name: "Gloria C.",
    rating: 5,
    source: "Homepage review",
    service: "tooth-extractions",
    text: "Friendly team. The procedure took less time than I thought, everything went well and I trust the staff there. 5 stars! Dr. B was great extracting my upper rear tooth. Here I am 12 hours later and feeling better. Would highly recommend Highlandtown Dental Group!",
  },
  {
    name: "David Brooke",
    rating: 5,
    source: "Dental Veneers page",
    service: "dental-veneers",
    text: "Best in Baltimore! Very positive group who enjoys helping all people. I highly recommend them to anyone that wants great grill work.",
  },
  {
    name: "Vanessa Carter",
    rating: 5,
    source: "Teeth Whitening page",
    service: "teeth-whitening",
    text: "Great service! The staff here are so friendly and knowledgeable. Every visit has been wonderful.",
  },
  {
    name: "Trina Gregory",
    rating: 5,
    source: "Emergency Dental Care page",
    service: "emergency-dental-care",
    text: "The office was able to squeeze me in for an emergency check before I left on a foreign trip. The facility was clean and quite impressive, and the location was convenient.",
  },
  {
    name: "Cory Donovan",
    rating: 5,
    source: "Dental Crowns page",
    service: "dental-crowns",
    text: "Extremely nice and very helpful staff! Highlandtown has completely changed my outlook and are helping me get back on track. Very clean facilities, convenient location.",
  },
  {
    name: "Natasha Hines",
    rating: 5,
    source: "Dental Implants page",
    service: "dental-implants",
    text: "I am very satisfied with the services they provided.",
  },
];

export const homepageReviews = reviews.slice(0, 5);
