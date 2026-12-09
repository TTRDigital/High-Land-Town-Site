import type { Service, ServiceCategory } from "./types";

export const categories: ServiceCategory[] = [
  {
    slug: "general-family-dentistry",
    name: "General & Family Dentistry",
    shortName: "General & Family",
    tagline: "Checkups, cleanings and everyday care for every age",
    intro:
      "From routine checkups to comprehensive treatment, our family dentists care for children (8 and up), adults and seniors under one roof. Expect a thorough exam, honest guidance and a comfortable, stress-free visit.",
    metaDescription: "Family dentist in Baltimore, MD for kids (8+), adults and seniors: checkups, cleanings, emergencies, TMJ care and extractions. Call 410-327-5488.",
    image: "/images/office/faq_photo.webp",
    imageAlt: "Two smiling Highlandtown Dental Group team members",
    imageWidth: 2000,
    imageHeight: 2269,
  },
  {
    slug: "restorative-dentistry",
    name: "Restorative Dentistry",
    shortName: "Restorative",
    tagline: "Repair, replace and rebuild with natural-looking results",
    intro:
      "Life takes a toll on teeth. Whether you need a crown, a bridge, implants, dentures or a root canal, restorative dentistry brings back the health, function and look of your smile.",
    metaDescription: "Crowns, bridges, implants, dentures and root canals in Baltimore, MD. Restorative dentistry that brings back health, function and looks. Call 410-327-5488.",
    image: "/images/office/firstvisit_photo1-1000.webp",
    imageAlt: "A Highlandtown Dental Group dentist treating a patient",
    imageWidth: 1000,
    imageHeight: 1288,
  },
  {
    slug: "cosmetic-dentistry",
    name: "Cosmetic Dentistry",
    shortName: "Cosmetic",
    tagline: "Where the artistry of dentistry meets the science of a beautiful smile",
    intro:
      "Cosmetic dentistry corrects discoloration, chips, cracks and gaps so you can share your smile without hesitation. Every plan is tailored to your goals and your face.",
    metaDescription: "Veneers and teeth whitening in Baltimore, MD. Cosmetic dentistry tailored to your goals and your face at Highlandtown Dental Group. Call 410-327-5488.",
    image: "/images/gallery/case-11-after.webp",
    imageAlt: "A real Highlandtown Dental Group patient's smile after cosmetic treatment",
    imageWidth: 1350,
    imageHeight: 735,
  },
  {
    slug: "dental-technology",
    name: "Dental Technology",
    shortName: "Technology",
    tagline: "Precise diagnostics and more comfortable visits",
    intro:
      "We invest in digital tools that make care faster, more accurate and more comfortable: 3D digital impressions, CBCT imaging, the iTero® scanner and fully paperless charting.",
    metaDescription: "3D digital impressions, CBCT imaging, the iTero® scanner and paperless charting in Baltimore, MD. Faster, more accurate, more comfortable visits. 410-327-5488.",
    image: "/images/office/firstvisit_photo3.webp",
    imageAlt: "Two Highlandtown Dental Group team members beside the digital charting screen",
    imageWidth: 1212,
    imageHeight: 944,
  },
];

const consult = (what: string) => ({
  title: "Consultation and exam",
  text: `${what} We review your goals and health history and take digital X-rays or a 3D scan as needed.`,
});

export const services: Service[] = [
  // ---------------- General & Family ----------------
  {
    slug: "emergency-dental-care",
    category: "general-family-dentistry",
    name: "Emergency Dental Care",
    h1: "Emergency Dentist in Baltimore, MD",
    metaTitle: "Emergency Dentist Baltimore, MD | Highlandtown Dental Group",
    metaDescription:
      "Toothache, broken or knocked-out tooth? Call Highlandtown Dental Group at 410-327-5488 for prompt emergency dental care in Baltimore, MD.",
    tagline: "Fast, compassionate relief when you need it most",
    intro:
      "When a dental emergency strikes, prompt, expert care makes all the difference. Our team, with experience in general dentistry and endodontics, treats severe toothaches, abscesses, broken or knocked-out teeth and other urgent problems quickly, and with compassion.",
    whenNeeded:
      "Call us right away for a severe or persistent toothache, swelling or signs of infection, a cracked, broken or knocked-out tooth, a lost crown or filling, or any injury to your mouth. Early treatment relieves pain faster and protects the tooth.",
    benefits: [
      { title: "Expertise across specialties", text: "General dentists and an endodontist on one team means comprehensive care whatever your emergency." },
      { title: "Pain relief first", text: "We focus on easing your pain immediately, then diagnose and treat the cause." },
      { title: "Advanced imaging", text: "Digital X-rays and CBCT imaging pinpoint the problem so treatment is accurate and efficient." },
      { title: "Convenient Highlandtown location", text: "On Eastern Avenue, minutes from Canton, Fells Point and Greektown." },
    ],
    steps: [
      { title: "Call 410-327-5488", text: "Tell us what happened. We'll give you first-aid guidance and get you in as soon as possible." },
      { title: "Relief and diagnosis", text: "We ease your pain, then use X-rays or a 3D scan to find the exact issue." },
      { title: "Treatment, explained", text: "We walk you through your options and treat the problem, often the same visit." },
      { title: "Follow-up plan", text: "You leave with clear aftercare instructions and a plan to protect the tooth long-term." },
    ],
    faqs: [
      { q: "What counts as a dental emergency?", a: "Severe toothache, swelling, an abscess, a broken or knocked-out tooth, a lost crown or filling, or any injury to the mouth. If you're unsure, call us and we'll advise you." },
      { q: "What should I do with a knocked-out tooth?", a: "Hold it by the crown, not the root, rinse gently without scrubbing, and keep it moist in milk or inside your cheek. Call us immediately; the sooner we see you, the better the chance of saving it." },
      { q: "Do you accept insurance for emergency visits?", a: "Yes. We work with most major PPO plans, and we'll explain costs before any treatment. CareCredit financing is also available." },
    ],
    featured: true,
    related: ["root-canal-therapy", "tooth-extractions", "dental-crowns"],
  },
  {
    slug: "pediatric-dentistry",
    category: "general-family-dentistry",
    name: "Pediatric Dentistry",
    h1: "Pediatric Dentistry in Baltimore, MD",
    metaTitle: "Pediatric Dentist Baltimore, MD | Highlandtown Dental Group",
    metaDescription:
      "Gentle, child-friendly dental care for kids ages 8 and up in Baltimore, MD. Highlandtown Dental Group makes every visit positive. Call 410-327-5488.",
    tagline: "A positive start for growing smiles",
    intro:
      "Children need a different kind of attention at the dentist. Our dentists and team are happy to treat children 8 years old and above, with a warm, patient approach that builds good habits and takes the fear out of dental visits.",
    whenNeeded:
      "Regular checkups monitor how teeth are growing, catch cavities early and give parents practical guidance on brushing, flossing and diet. Starting early sets up a lifetime of healthy habits.",
    benefits: [
      { title: "Child-friendly atmosphere", text: "We prioritize comfort and ease anxiety with age-appropriate explanations." },
      { title: "Prevention focus", text: "Cleanings, exams and guidance that stop problems before they start." },
      { title: "Early intervention", text: "Spotting orthodontic, bite or speech-related issues early keeps treatment simpler." },
      { title: "Whole family, one office", text: "Parents and kids can be seen at the same location." },
    ],
    steps: [
      { title: "Welcome and get comfortable", text: "We introduce your child to the team and the tools at their pace." },
      { title: "Gentle exam and cleaning", text: "A thorough but gentle checkup, with X-rays only when needed." },
      { title: "Coaching for home", text: "Simple, practical tips so brushing and flossing become habits." },
    ],
    faqs: [
      { q: "What ages do you treat?", a: "Our pediatric dental services are for children 8 years old and above." },
      { q: "How often should my child visit?", a: "Every six months for a cleaning and exam, unless we recommend a different schedule." },
      { q: "Can parents come into the treatment room?", a: "Yes. Ask our team and we'll make sure your child feels supported." },
    ],
    related: ["preventive-dentistry", "emergency-dental-care"],
  },
  {
    slug: "preventive-dentistry",
    category: "general-family-dentistry",
    name: "Preventive Dentistry",
    h1: "Preventive Dentistry in Baltimore, MD",
    metaTitle: "Preventive Dentistry Baltimore, MD | Highlandtown Dental Group",
    metaDescription:
      "Routine cleanings, exams and digital X-rays that catch problems early. Preventive dentistry in Baltimore, MD from Highlandtown Dental Group. Call 410-327-5488.",
    tagline: "Small habits now, fewer problems later",
    intro:
      "Preventive dentistry is a proactive approach for everyone, not just patients with problems. Regular checkups and cleanings catch potential issues early, prevent cavities and gum disease, and help you avoid more extensive treatment down the road.",
    whenNeeded:
      "Everyone benefits from a cleaning and exam every six months. If you notice bleeding gums, sensitivity, bad breath or it has simply been a while, it's time to book.",
    benefits: [
      { title: "Catch issues early", text: "Decay and gum disease are far easier to treat when found at a routine visit." },
      { title: "Save money", text: "Preventive care avoids the cost of larger restorations later." },
      { title: "Personal coaching", text: "Hygiene advice tailored to your mouth, not generic tips." },
      { title: "Oral cancer screening", text: "Regular visits let us spot early signs that have no symptoms." },
    ],
    steps: [
      { title: "Comprehensive exam", text: "We check for decay, assess gum health and examine your bite." },
      { title: "Professional cleaning", text: "Plaque and tartar are removed to prevent cavities and gum disease." },
      { title: "Your home-care plan", text: "Practical insights so you can take an active role in your dental health." },
    ],
    faqs: [
      { q: "How often do I need a cleaning?", a: "Every six months for most patients. Those with gum disease, braces or implants may need more frequent visits." },
      { q: "Are digital X-rays safe?", a: "Digital X-rays use very low radiation and are only taken when needed for diagnosis." },
      { q: "Is a cleaning covered by insurance?", a: "Most PPO plans cover preventive visits. We verify your benefits before your appointment." },
    ],
    related: ["pediatric-dentistry", "teeth-whitening"],
  },
  {
    slug: "tmj-treatment",
    category: "general-family-dentistry",
    name: "TMJ Treatment",
    h1: "TMJ Treatment in Baltimore, MD",
    metaTitle: "TMJ Treatment Baltimore, MD | Highlandtown Dental Group",
    metaDescription:
      "Jaw pain, clicking or headaches? Highlandtown Dental Group offers personalized TMJ treatment in Baltimore, MD. Call 410-327-5488 to schedule an evaluation.",
    tagline: "Relief for jaw pain, clicking and tension headaches",
    intro:
      "Temporomandibular joint (TMJ) disorders can affect eating, speaking and even sleeping. If you have jaw pain, clicking or popping, or trouble opening and closing your mouth, it's time to explore treatment options.",
    whenNeeded:
      "Persistent jaw pain or tenderness, clicking or popping sounds, difficulty chewing or fully opening your mouth, and chronic headaches or earaches can all point to a TMJ disorder.",
    benefits: [
      { title: "Less pain, better function", text: "Treating the underlying cause improves jaw movement and reduces discomfort." },
      { title: "Fewer headaches", text: "Many patients see relief from related headaches and earaches." },
      { title: "Conservative first", text: "Options range from lifestyle changes and oral appliances to referrals for advanced care." },
      { title: "Prevents worsening", text: "Timely treatment can avoid more invasive intervention later." },
    ],
    steps: [
      consult("A thorough exam of your jaw joint and bite."),
      { title: "Imaging if needed", text: "X-rays or CBCT imaging give a detailed view of the joint." },
      { title: "Personalized plan", text: "From night guards and physical therapy to further treatment for severe cases." },
    ],
    faqs: [
      { q: "What causes TMJ disorders?", a: "Teeth grinding, stress, bite problems, injury and arthritis are common contributors. An exam helps identify your cause." },
      { q: "Will I need surgery?", a: "Most patients improve with conservative options such as oral appliances and habit changes. Surgery is reserved for severe cases." },
      { q: "Does a night guard help?", a: "A custom oral appliance can reduce grinding and relieve pressure on the joint. We'll let you know if it suits your case." },
    ],
    related: ["preventive-dentistry", "cbct-imaging"],
  },
  {
    slug: "tooth-extractions",
    category: "general-family-dentistry",
    name: "Tooth Extractions",
    h1: "Tooth Extractions in Baltimore, MD",
    metaTitle: "Tooth Extractions Baltimore, MD | Highlandtown Dental Group",
    metaDescription:
      "Gentle tooth extractions in Baltimore, MD for decayed, damaged or impacted teeth, with clear aftercare. Highlandtown Dental Group, 410-327-5488.",
    tagline: "Gentle removal, clear aftercare, and a plan for what comes next",
    intro:
      "The thought of an extraction can be unsettling. Understanding why it's recommended, what to expect and how it protects your overall oral health helps ease those concerns. We only recommend extraction when keeping the tooth poses a greater risk to your smile.",
    whenNeeded:
      "Common reasons include severe decay, damage from trauma that can't be repaired, advanced periodontal disease, overcrowding, or impacted wisdom teeth.",
    benefits: [
      { title: "Stops infection spreading", text: "Removing a badly damaged tooth protects neighboring teeth and gums." },
      { title: "Comfortable procedure", text: "Local anesthetic ensures the extraction itself is painless." },
      { title: "Prepares for restoration", text: "Extraction paves the way for implants or bridges to restore function." },
      { title: "Clear aftercare", text: "You leave with instructions on swelling, food and medication for a smooth recovery." },
    ],
    steps: [
      consult("We examine the tooth and may take X-rays for a precise evaluation."),
      { title: "Numbing and removal", text: "The area is numbed with local anesthetic; the tooth is removed gently and efficiently." },
      { title: "Recovery", text: "Mild swelling is normal and subsides within a few days. We check in and discuss replacement options." },
    ],
    faqs: [
      { q: "Does a tooth extraction hurt?", a: "The area is fully numbed, so you should feel pressure but not pain. Mild discomfort afterward is managed with over-the-counter or prescribed medication." },
      { q: "How long is recovery?", a: "Most patients feel back to normal within a few days. Following aftercare instructions speeds healing." },
      { q: "What replaces the tooth?", a: "Depending on the tooth and your goals, a dental implant, bridge or denture can restore function and appearance." },
    ],
    related: ["dental-implants", "dental-bridges", "emergency-dental-care"],
  },

  // ---------------- Restorative ----------------
  {
    slug: "dental-implants",
    category: "restorative-dentistry",
    name: "Dental Implants",
    h1: "Dental Implants in Baltimore, MD",
    metaTitle: "Dental Implants Baltimore, MD | Highlandtown Dental Group",
    metaDescription:
      "Replace missing teeth with durable, natural-looking dental implants in Baltimore, MD. Personalized care from Highlandtown Dental Group. Call 410-327-5488.",
    tagline: "A permanent, natural-looking answer to missing teeth",
    intro:
      "Dental implants offer a durable, natural-looking solution for missing teeth. A titanium post integrates with your jawbone and acts as a new root for a custom crown, giving you stability that dentures and bridges can't match, and preventing bone loss.",
    whenNeeded:
      "Implants replace a single missing tooth, several teeth, or anchor a full arch. They're ideal if you want a fixed solution that looks, feels and functions like your own teeth.",
    benefits: [
      { title: "Preserves healthy teeth", text: "No need to cut down neighboring teeth as with conventional bridgework." },
      { title: "Comfort and confidence", text: "Implants become part of you, eliminating the discomfort of removable dentures." },
      { title: "Convenience", text: "No adhesives and nothing to remove at night." },
      { title: "Protects your jawbone", text: "The implant stimulates bone like a natural root, preventing bone loss." },
    ],
    steps: [
      consult("We assess bone health with CBCT 3D imaging and plan the ideal implant position."),
      { title: "Implant placement", text: "The titanium post is placed with advanced techniques for a comfortable, efficient procedure." },
      { title: "Healing", text: "Over a few months the implant fuses with your bone. We provide full aftercare instructions." },
      { title: "Your new crown", text: "A custom crown is attached, restoring your smile and your bite." },
    ],
    faqs: [
      { q: "How long do dental implants last?", a: "With good home care and regular visits, implants can last for decades. The crown may be replaced over time due to normal wear." },
      { q: "Is the procedure painful?", a: "Placement is done under local anesthetic, and most patients report less discomfort than expected. We guide you through recovery." },
      { q: "Can I finance implants?", a: "Yes. We offer CareCredit financing and accept HSA/FSA payments. We'll give you a clear estimate before treatment." },
    ],
    featured: true,
    related: ["dental-crowns", "dental-bridges", "dentures", "cbct-imaging"],
  },
  {
    slug: "dental-crowns",
    category: "restorative-dentistry",
    name: "Dental Crowns",
    h1: "Dental Crowns in Baltimore, MD",
    metaTitle: "Dental Crowns Baltimore, MD | Highlandtown Dental Group",
    metaDescription:
      "Protect and restore a damaged tooth with a custom dental crown in Baltimore, MD. Natural-looking, long-lasting results. Highlandtown Dental Group, 410-327-5488.",
    tagline: "Protect a weak tooth and restore its shape, strength and look",
    intro:
      "A dental crown is a custom-fitted cap that covers a damaged or decayed tooth. Crafted from porcelain, ceramic or metal alloys to closely mimic natural teeth, each crown is matched to your unique dental structure for comfort and durability.",
    whenNeeded:
      "Crowns are recommended for a cracked or badly worn tooth, a large cavity that a filling can't repair, a tooth that has had a root canal, or to cover a dental implant.",
    benefits: [
      { title: "Protects a weak tooth", text: "Shields the tooth from further damage." },
      { title: "Restores function", text: "Chew and speak comfortably again." },
      { title: "Natural appearance", text: "Shade-matched to blend seamlessly with your smile." },
      { title: "Lasts for years", text: "With proper care, a crown provides long-term protection." },
    ],
    steps: [
      consult("We assess the tooth's condition and discuss crown materials."),
      { title: "Tooth preparation", text: "The tooth is reshaped under local anesthetic so the crown fits properly." },
      { title: "Digital impressions", text: "A 3D scan captures the exact shape for a seamless, custom fit." },
      { title: "Placement", text: "Your crown is bonded in place, restoring shape, size, strength and appearance." },
    ],
    faqs: [
      { q: "How long does a crown last?", a: "Typically many years with good hygiene and regular checkups." },
      { q: "Porcelain or metal?", a: "Porcelain offers the most natural look; metal alloys are very strong for back teeth. We'll recommend the best option for the tooth." },
      { q: "Will the crown look fake?", a: "No. Crowns are custom shaded and shaped to match your neighboring teeth." },
    ],
    featured: true,
    related: ["porcelain-dental-crowns", "root-canal-therapy", "dental-implants"],
  },
  {
    slug: "porcelain-dental-crowns",
    category: "restorative-dentistry",
    name: "Porcelain Dental Crowns",
    h1: "Porcelain Dental Crowns in Baltimore, MD",
    metaTitle: "Porcelain Crowns Baltimore, MD | Highlandtown Dental Group",
    metaDescription:
      "Porcelain dental crowns in Baltimore, MD that mimic natural enamel. Durable, biocompatible, custom-made at Highlandtown Dental Group. Call 410-327-5488.",
    tagline: "Lifelike strength for damaged or weakened teeth",
    intro:
      "Porcelain crowns are one of the most reliable and aesthetic solutions for restoring damaged or weakened teeth. Our team combines advanced technology with years of restorative expertise to deliver natural-looking, durable results.",
    whenNeeded:
      "A porcelain crown is ideal after a root canal, for a large cavity that can't be filled, for a cracked or fractured tooth, or for a tooth that is deeply discolored, misshapen or unevenly sized.",
    benefits: [
      { title: "Natural aesthetics", text: "Porcelain mimics the light-reflecting properties of natural enamel for a lifelike finish." },
      { title: "Durability", text: "Lasting protection for weakened teeth so you can chew and speak comfortably." },
      { title: "Biocompatibility", text: "Gentle on gum tissue, reducing the risk of irritation." },
      { title: "Reduced sensitivity", text: "Unlike metal, porcelain doesn't conduct heat or cold." },
    ],
    steps: [
      consult("We examine the tooth and determine the best restorative approach."),
      { title: "Preparation and digital impressions", text: "Decay or old restorations are gently removed; digital impressions ensure an accurate fit." },
      { title: "Custom crown", text: "Your crown is crafted from high-quality porcelain matched to the color and translucency of your teeth." },
      { title: "Bonding and final adjustments", text: "The crown is bonded in place and adjusted for a perfect bite." },
    ],
    faqs: [
      { q: "Is porcelain strong enough for molars?", a: "Modern porcelain and ceramic materials are very strong. We'll recommend the right material for each tooth." },
      { q: "How do I care for a porcelain crown?", a: "Brush and floss normally and keep up regular checkups. Avoid chewing ice or very hard objects." },
      { q: "Does the crown stain?", a: "Porcelain resists staining better than natural enamel." },
    ],
    related: ["dental-crowns", "dental-veneers", "root-canal-therapy"],
  },
  {
    slug: "dental-bridges",
    category: "restorative-dentistry",
    name: "Dental Bridges",
    h1: "Dental Bridges in Baltimore, MD",
    metaTitle: "Dental Bridges Baltimore, MD | Highlandtown Dental Group",
    metaDescription:
      "Replace missing teeth with a custom dental bridge in Baltimore, MD. Restore chewing, speech and your smile at Highlandtown Dental Group. Call 410-327-5488.",
    tagline: "Close the gap and keep neighboring teeth where they belong",
    intro:
      "A dental bridge is a reliable way to replace one or more missing teeth. Anchored by crowns on the neighboring teeth, a custom bridge restores chewing, speech and the look of your smile while keeping surrounding teeth from shifting.",
    whenNeeded:
      "If you have difficulty chewing, notice changes in your bite, or want to restore your smile after losing a tooth to injury or decay, a bridge may be the ideal solution.",
    benefits: [
      { title: "Improved chewing and speech", text: "Restores full function so you can enjoy a varied diet." },
      { title: "Prevents shifting", text: "Keeps surrounding teeth from drifting into the gap." },
      { title: "Seamless look", text: "Blends with your natural teeth and boosts confidence." },
      { title: "Supports jaw structure", text: "Helps maintain the integrity of your bite and jaw." },
    ],
    steps: [
      consult("We examine your oral health and may take X-rays of the surrounding teeth and jawbone."),
      { title: "Prepare the anchor teeth", text: "Teeth on either side of the gap are prepared for crowns that will hold the bridge." },
      { title: "Impressions", text: "Digital impressions ensure the bridge fits your natural dental arch." },
      { title: "Placement", text: "Your custom bridge is fitted and bonded, restoring function and aesthetics." },
    ],
    faqs: [
      { q: "Bridge or implant?", a: "Both replace missing teeth. Implants don't rely on neighboring teeth; bridges are faster and often more affordable. We'll help you choose." },
      { q: "How long does a bridge last?", a: "Many years with good hygiene, especially flossing under the bridge." },
      { q: "Is the process painful?", a: "Teeth are numbed during preparation, and most patients adapt to the bridge within days." },
    ],
    related: ["dental-implants", "dental-crowns", "dentures"],
  },
  {
    slug: "dentures",
    category: "restorative-dentistry",
    name: "Dentures",
    h1: "Custom-Made Dentures in Baltimore, MD",
    metaTitle: "Dentures Baltimore, MD | Highlandtown Dental Group",
    metaDescription:
      "Custom full and partial dentures in Baltimore, MD that look natural and fit comfortably. Regain your smile with Highlandtown Dental Group. Call 410-327-5488.",
    tagline: "Eat, speak and smile with confidence again",
    intro:
      "If you're missing several teeth or an entire arch, custom dentures restore your smile and your ability to eat, speak and socialize with confidence. Modern dentures closely mimic the look and feel of natural teeth.",
    whenNeeded:
      "Dentures are a versatile option when multiple teeth are missing, whether a few teeth (partial dentures) or a full arch (complete dentures).",
    benefits: [
      { title: "Restored function", text: "Bite, chew and speak with ease, supporting proper nutrition." },
      { title: "Natural look", text: "Designed to match your face and complement your features." },
      { title: "Facial support", text: "Supports facial muscles and helps prevent a sunken appearance." },
      { title: "Personalized fit", text: "Multiple fittings and adjustments ensure comfort." },
    ],
    steps: [
      consult("We evaluate your oral health and determine the most suitable type of denture."),
      { title: "Impressions and design", text: "Precise impressions capture the shape of your mouth for a custom fit." },
      { title: "Fittings and adjustments", text: "Over a few appointments we refine the fit and appearance." },
      { title: "Ongoing care", text: "We'll guide you on cleaning and schedule check-ins to keep the fit comfortable." },
    ],
    faqs: [
      { q: "Full or partial dentures?", a: "Partial dentures replace a few missing teeth; complete dentures replace a full arch. Your exam determines the right choice." },
      { q: "Can dentures be anchored by implants?", a: "Yes. Implant-supported dentures add stability. Ask us whether you're a candidate." },
      { q: "How long does it take to adjust?", a: "Most patients adapt within a few weeks. We make adjustments as needed." },
    ],
    related: ["dental-implants", "dental-bridges", "tooth-extractions"],
  },
  {
    slug: "root-canal-therapy",
    category: "restorative-dentistry",
    name: "Root Canal Therapy",
    h1: "Root Canal Therapy in Baltimore, MD",
    metaTitle: "Root Canal Baltimore, MD | Highlandtown Dental Group",
    metaDescription:
      "Save an infected tooth and stop the pain with gentle root canal therapy in Baltimore, MD. Endodontic care at Highlandtown Dental Group. Call 410-327-5488.",
    tagline: "Save your natural tooth and stop the pain",
    intro:
      "Root canal therapy saves a severely damaged or infected tooth. Despite its reputation, it's a straightforward, virtually painless procedure, and our team includes an endodontist, Dr. Kunhyung Kim, who focuses on exactly this kind of care.",
    whenNeeded:
      "A root canal is needed when the pulp inside the tooth becomes infected or damaged from decay, a crack or repeated treatment. Signs include persistent toothache, sensitivity to hot and cold, swollen gums and darkening of the tooth.",
    benefits: [
      { title: "Relieves pain", text: "Removing the infected pulp eliminates the source of your toothache." },
      { title: "Keeps your natural tooth", text: "Avoids extraction and preserves chewing function and alignment." },
      { title: "Stops infection spreading", text: "Sealing the tooth protects surrounding tissue." },
      { title: "Endodontic expertise", text: "Treatment from a team that includes an endodontist." },
    ],
    steps: [
      consult("We confirm the diagnosis with an exam and X-rays."),
      { title: "Numbing", text: "Local anesthetic keeps you comfortable throughout." },
      { title: "Clean and seal", text: "The infected pulp is removed, the canals are cleaned and the tooth is sealed." },
      { title: "Protect with a crown", text: "A crown is usually placed to reinforce the treated tooth." },
    ],
    faqs: [
      { q: "Does a root canal hurt?", a: "No. The tooth is numbed and most patients compare it to getting a filling. It relieves the pain the infection was causing." },
      { q: "How many visits?", a: "Often one or two, plus a visit for the crown." },
      { q: "What if I wait?", a: "Infection can spread and the tooth may need extraction. Earlier treatment is simpler and more comfortable." },
    ],
    related: ["dental-crowns", "porcelain-dental-crowns", "emergency-dental-care"],
  },

  // ---------------- Cosmetic ----------------
  {
    slug: "dental-veneers",
    category: "cosmetic-dentistry",
    name: "Dental Veneers",
    h1: "Dental Veneers in Baltimore, MD",
    metaTitle: "Dental Veneers Baltimore, MD | Highlandtown Dental Group",
    metaDescription:
      "Fix chips, gaps and discoloration with custom porcelain veneers in Baltimore, MD. Natural, durable results at Highlandtown Dental Group. Call 410-327-5488.",
    tagline: "A dramatic smile transformation in just a few visits",
    intro:
      "Veneers are thin, custom-made shells bonded to the front of your teeth to change their color, shape, size or length. Our dentists use advanced techniques to ensure a natural look and feel.",
    whenNeeded:
      "Veneers correct discoloration that whitening can't fix, chips, small gaps, worn edges and minor misalignment.",
    benefits: [
      { title: "Instant transformation", text: "Dramatically change your smile in just a few visits." },
      { title: "Durable and stain-resistant", text: "Materials resist stains and mimic the light-reflecting properties of enamel." },
      { title: "Versatile", text: "Corrects discoloration, chips and gaps in one treatment." },
      { title: "Custom-designed", text: "Shape and shade are planned around your face and goals." },
    ],
    steps: [
      consult("We discuss your goals and design a treatment plan."),
      { title: "Preparation and impressions", text: "Teeth are gently prepared and scanned for your custom veneers." },
      { title: "Bonding", text: "Your veneers are bonded to your teeth, instantly enhancing your smile." },
    ],
    faqs: [
      { q: "How long do veneers last?", a: "Porcelain veneers typically last many years with good care and regular checkups." },
      { q: "Are veneers reversible?", a: "A small amount of enamel is usually removed, so veneers are considered a long-term commitment." },
      { q: "Do veneers look natural?", a: "Yes. They're custom shaded and shaped to blend with your smile." },
    ],
    featured: true,
    related: ["teeth-whitening", "porcelain-dental-crowns", "invisalign"],
  },
  {
    slug: "teeth-whitening",
    category: "cosmetic-dentistry",
    name: "Teeth Whitening",
    h1: "Teeth Whitening in Baltimore, MD",
    metaTitle: "Teeth Whitening Baltimore, MD | Highlandtown Dental Group",
    metaDescription:
      "Safe, fast, professional teeth whitening in Baltimore, MD with results over-the-counter kits can't match. Highlandtown Dental Group, 410-327-5488.",
    tagline: "Lift stains safely for a brighter, more confident smile",
    intro:
      "Professional whitening removes stains and discoloration for a noticeably brighter smile, with results that over-the-counter products can't match. Treatments are overseen by our dentists and tailored to your goals.",
    whenNeeded:
      "Whitening is ideal for stains from coffee, tea, wine, tobacco or age. A quick exam confirms your teeth and gums are healthy enough to whiten.",
    benefits: [
      { title: "Effective", text: "Significantly better results than over-the-counter kits." },
      { title: "Safe", text: "Overseen by experienced dentists with techniques that minimize sensitivity." },
      { title: "Customized", text: "The method and strength are matched to your teeth and goals." },
      { title: "Fast", text: "See noticeable results quickly." },
    ],
    steps: [
      consult("We evaluate your dental health and discuss the shade you want."),
      { title: "Choose your method", text: "We select the most suitable whitening approach for you." },
      { title: "Whitening", text: "Advanced techniques minimize sensitivity and deliver immediate results." },
    ],
    faqs: [
      { q: "Will whitening make my teeth sensitive?", a: "Some patients notice mild, temporary sensitivity. Our techniques and products are chosen to minimize it." },
      { q: "How long do results last?", a: "Months to years depending on diet and habits. Touch-ups keep your smile bright." },
      { q: "Does whitening work on crowns or veneers?", a: "No. Whitening affects natural enamel only, so we plan it before cosmetic restorations." },
    ],
    featured: true,
    related: ["dental-veneers", "preventive-dentistry"],
  },

  // ---------------- Invisalign (top-level) ----------------
  {
    slug: "invisalign",
    category: null,
    name: "Invisalign®",
    h1: "Invisalign® Clear Aligners in Baltimore, MD",
    metaTitle: "Invisalign Baltimore, MD | Highlandtown Dental Group",
    metaDescription:
      "Straighten teeth discreetly with Invisalign® clear aligners in Baltimore, MD. Digital scan, custom plan, no brackets. Highlandtown Dental Group, 410-327-5488.",
    tagline: "Straighten discreetly with clear aligners designed around your life",
    intro:
      "Invisalign® uses a series of clear, custom-made aligners to gradually move your teeth into their ideal position. They're virtually invisible and removable for eating and cleaning, with no metal brackets or wires.",
    whenNeeded:
      "Invisalign treats crowding, gaps, and many bite issues for teens and adults who want a discreet alternative to braces. A consultation and 3D scan confirm whether you're a candidate.",
    benefits: [
      { title: "Nearly invisible", text: "Straighten your teeth without anyone noticing." },
      { title: "Removable", text: "Take aligners out to eat, brush and floss, making hygiene easier." },
      { title: "Comfortable", text: "Smooth plastic with no brackets or wires to irritate your mouth." },
      { title: "Predictable", text: "A digital plan shows your expected results before you begin." },
    ],
    steps: [
      { title: "Consultation and 3D scan", text: "Our iTero® scanner captures a precise digital impression, no goopy molds, and we map your treatment plan." },
      { title: "Your custom aligners", text: "Each set is worn for about two weeks before moving to the next in the series." },
      { title: "Check-ins", text: "Short visits let us track progress and make adjustments." },
      { title: "Retain your results", text: "A retainer keeps your new smile in place." },
    ],
    faqs: [
      { q: "How long does Invisalign take?", a: "Many cases finish in 12 to 18 months, though every plan is personalized." },
      { q: "How many hours a day do I wear them?", a: "About 20 to 22 hours a day, removing them only to eat and clean your teeth." },
      { q: "Is Invisalign covered by insurance?", a: "Some plans include orthodontic benefits. We verify coverage and offer flexible payment options." },
    ],
    featured: true,
    related: ["itero-digital-scanner", "teeth-whitening", "dental-veneers"],
  },

  // ---------------- Technology ----------------
  {
    slug: "3d-digital-impressions",
    category: "dental-technology",
    name: "3D Digital Impressions",
    h1: "3D Digital Impressions in Baltimore, MD",
    metaTitle: "3D Digital Impressions | Highlandtown Dental Group",
    metaDescription:
      "Fast, precise 3D digital impressions replace uncomfortable molds for crowns, bridges, veneers and aligners at Highlandtown Dental Group in Baltimore, MD.",
    tagline: "No more goopy molds",
    intro:
      "3D digital impressions are a faster, more comfortable way to capture the exact shape of your teeth for crowns, bridges, veneers and aligners. A handheld scanner creates a detailed 3D model in minutes.",
    whenNeeded:
      "Any restoration or appliance that needs an impression: crowns, bridges, veneers, dentures, night guards and clear aligners.",
    benefits: [
      { title: "More accurate", text: "Precision beyond traditional molds means a better fit and fewer adjustments." },
      { title: "More comfortable", text: "No messy materials or gag-inducing trays." },
      { title: "Faster workflow", text: "Digital files go straight to the lab." },
      { title: "See it yourself", text: "View your scan on screen and understand your treatment." },
    ],
    steps: [
      { title: "Quick scan", text: "Our dentist guides a small scanner over your teeth, capturing images in real time." },
      { title: "Instant 3D model", text: "The model is reviewed with you on screen." },
      { title: "Precise restoration", text: "The scan becomes the foundation for your custom crown, veneer or aligner." },
    ],
    faqs: [
      { q: "Does scanning hurt?", a: "No. It's noninvasive and takes just a few minutes." },
      { q: "Is it accurate?", a: "Digital impressions are more precise than traditional molds, improving fit." },
      { q: "Which treatments use it?", a: "Crowns, bridges, veneers, dentures, night guards and Invisalign." },
    ],
    related: ["itero-digital-scanner", "dental-crowns", "invisalign"],
  },
  {
    slug: "cbct-imaging",
    category: "dental-technology",
    name: "CBCT Imaging",
    h1: "CBCT 3D Imaging in Baltimore, MD",
    metaTitle: "CBCT Cone Beam Imaging | Highlandtown Dental Group",
    metaDescription:
      "Cone beam CT imaging gives detailed 3D views for implant planning, TMJ evaluation and complex cases at Highlandtown Dental Group in Baltimore, MD.",
    tagline: "A complete 3D view for precise planning",
    intro:
      "Cone beam computed tomography (CBCT) produces detailed 3D images of your teeth, jaw and surrounding structures in a single quick rotation, elevating diagnostics and treatment planning.",
    whenNeeded:
      "CBCT is especially valuable for dental implant planning, evaluating impacted teeth, TMJ disorders, sinus issues and locating hard-to-see problems.",
    benefits: [
      { title: "Precise implant placement", text: "3D detail ensures optimal positioning for long-term success." },
      { title: "Lower radiation than medical CT", text: "Superior imaging with a smaller dose." },
      { title: "Quick and comfortable", text: "One rotation around your head, no bitewings." },
      { title: "Less chair time", text: "Faster diagnosis means more efficient treatment." },
    ],
    steps: [
      { title: "Position", text: "You sit or stand still for a few seconds." },
      { title: "Single rotation", text: "The scanner captures high-resolution 3D images." },
      { title: "Review together", text: "We walk you through what the images show and the plan." },
    ],
    faqs: [
      { q: "Is CBCT safe?", a: "Yes. It uses significantly less radiation than a traditional medical CT scan." },
      { q: "When is it needed?", a: "For implants, complex extractions, TMJ evaluation and other cases where 2D X-rays aren't enough." },
      { q: "How long does it take?", a: "The scan itself takes seconds." },
    ],
    related: ["dental-implants", "tmj-treatment", "3d-digital-impressions"],
  },
  {
    slug: "itero-digital-scanner",
    category: "dental-technology",
    name: "iTero® Digital Scanner",
    h1: "iTero® Digital Scanner in Baltimore, MD",
    metaTitle: "iTero Digital Scanner | Highlandtown Dental Group",
    metaDescription:
      "The iTero® digital scanner creates a precise 3D model of your teeth for Invisalign, crowns and smile makeovers at Highlandtown Dental Group in Baltimore, MD.",
    tagline: "See your smile plan before you start",
    intro:
      "The iTero® scanner uses advanced laser technology to create a 3D rendition of your teeth in minutes. It replaces goopy impressions and lets you and your dentist review images in real time.",
    whenNeeded:
      "Orthodontic treatment such as Invisalign, restorative procedures and comprehensive smile makeovers.",
    benefits: [
      { title: "Accuracy", text: "Better-fitting restorations and aligners." },
      { title: "Better communication", text: "Real-time visualization helps you understand your options." },
      { title: "Faster treatment", text: "Streamlined fabrication means quicker results." },
      { title: "Comfort", text: "No molds, no discomfort." },
    ],
    steps: [
      { title: "Gentle scan", text: "The wand is maneuvered around your mouth capturing precise detail." },
      { title: "Instant visualization", text: "Review the 3D model with your dentist on screen." },
      { title: "Plan", text: "The scan drives your Invisalign or restorative plan." },
    ],
    faqs: [
      { q: "Is the iTero scan used for Invisalign?", a: "Yes. It's the scan that starts your Invisalign treatment plan." },
      { q: "How long does it take?", a: "Just a few minutes." },
      { q: "Is it comfortable?", a: "Yes. There are no trays or impression material." },
    ],
    related: ["invisalign", "3d-digital-impressions"],
  },
  {
    slug: "paperless-charting",
    category: "dental-technology",
    name: "Paperless Charting",
    h1: "Paperless Charting",
    metaTitle: "Paperless Charting | Highlandtown Dental Group",
    metaDescription:
      "Secure digital records make visits faster and more accurate at Highlandtown Dental Group in Baltimore, MD. Complete forms online before your visit.",
    tagline: "Secure digital records, smoother visits",
    intro:
      "Paperless charting replaces pen-and-paper records with secure digital alternatives. It streamlines check-in, improves accuracy and lets our team access your information instantly.",
    whenNeeded:
      "Every visit. Complete your patient forms online before you arrive to save time at check-in.",
    benefits: [
      { title: "Accuracy", text: "Fewer errors than manual data entry." },
      { title: "Security", text: "Records are stored securely, protecting against loss or damage." },
      { title: "Shorter waits", text: "Instant access to your history keeps appointments on schedule." },
      { title: "Eco-friendly", text: "Significantly less paper." },
    ],
    steps: [
      { title: "Complete forms online", text: "Fill in your patient forms before your first visit." },
      { title: "Instant access", text: "Your dentist reviews your records on screen during the visit." },
      { title: "Updated every visit", text: "Treatment notes and X-rays are stored in one place." },
    ],
    faqs: [
      { q: "Is my information secure?", a: "Yes. Records are stored in secure electronic systems." },
      { q: "Where do I fill out forms?", a: "On our Patient Forms page, in English or Spanish." },
      { q: "Can you share records with a specialist?", a: "Yes, digital records make referrals faster." },
    ],
    related: ["preventive-dentistry"],
  },
];

export const servicePath = (s: Service) => (s.category ? `/services/${s.category}/${s.slug}/` : `/services/${s.slug}/`);
export const categoryPath = (c: ServiceCategory) => `/services/${c.slug}/`;
export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const servicesInCategory = (slug: string) => services.filter((s) => s.category === slug);
export const featuredServices = services.filter((s) => s.featured);
