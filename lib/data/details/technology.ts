import type { ServiceDetail } from "../types";

export const details: Record<string, ServiceDetail> = {
  "3d-digital-impressions": {
    overviewTitle: "What are 3D digital impressions?",
    overview: [
      "A dental impression records the shape of your teeth and gums. For decades it meant holding a tray of soft putty in your mouth until it set. A 3D digital impression captures the same information with a small handheld camera that photographs your teeth as it moves and builds a precise model on a screen beside the chair.",
      "The model can be enlarged, rotated and measured, so your dentist can check a crown preparation before it goes to the lab. Because it is a file rather than a tray of material, it cannot distort, shrink or break in transit, one reason digitally made restorations tend to fit well the first time.",
      "At Highlandtown Dental Group, digital impressions are taken with the iTero® scanner for adults and children from age 8, and reviewed with you in English or Spanish.",
    ],
    optionsTitle: "What it is used for",
    options: [
      { title: "Crowns and bridges", text: "Records the prepared tooth and its neighbors so the lab can make a restoration that seats cleanly and meets the opposing teeth." },
      { title: "Veneers", text: "Thin veneers depend on an exact record of each tooth surface to stay slim and natural looking." },
      { title: "Invisalign and other aligners", text: "Treatment starts with a digital model of both arches, used to plan each stage of movement." },
      { title: "Dentures and partials", text: "Scans of remaining teeth and gum ridges help design removable appliances." },
      { title: "Night guards and retainers", text: "An accurate model means an appliance that fits without pressure points." },
      { title: "Monitoring over time", text: "Scans from different visits can be compared to track wear, recession or tooth movement." },
    ],
    candidates: [
      "You need a crown, bridge, inlay or onlay and the lab needs a record of the prepared tooth",
      "You are starting Invisalign and a model of both arches is needed to plan your aligners",
      "You are getting veneers and the result depends on fine surface detail",
      "You need a night guard, retainer or sports guard made to your bite",
      "You have gagged with tray impressions in the past and would prefer a gentler approach",
    ],
    before: [
      "No preparation is needed. Brush as you normally would",
      "Tell us if you wear a removable appliance so we know whether to scan with it in or out",
      "If you have a strong gag reflex, let us know. The wand is small and we can pause at any time",
    ],
    after: [
      "The scan is checked on screen right away, and any area that needs more detail is rescanned in seconds",
      "For crowns, bridges and veneers the file goes electronically to the laboratory, which shortens the wait",
      "The scan is stored in your digital chart, including for when a retainer or guard needs replacing",
    ],
    cost: "A digital impression is usually part of the treatment it supports, such as a crown or a set of aligners, rather than a separate item on your bill, and coverage follows your plan's rules for that procedure. We accept most major PPO dental plans, verify benefits in advance and offer CareCredit financing.",
    faqs: [
      { q: "Is the scanner safe?", a: "Yes. The wand uses light to photograph your teeth and involves no radiation, so a scan can be repeated as often as needed. It is suitable for children and for patients who are pregnant." },
      { q: "How long does a digital impression take?", a: "A full arch usually takes a few minutes, and a single tooth for a crown is quicker. If a section needs more detail the dentist passes the wand over it again rather than starting over." },
      { q: "Is it as accurate as a traditional mold?", a: "In most situations it is at least as accurate and often more consistent, because no material can distort as it sets or ships. The dentist also checks the model on screen before sending it." },
      { q: "What if I move or need a break?", a: "Nothing is lost. Scanning pauses when the wand is lifted and resumes where it left off. You can swallow, close your mouth or ask a question at any time without starting over." },
      { q: "Will I still need a bite registration?", a: "The scanner records how your upper and lower teeth meet, so a separate bite registration is rarely needed. In complex cases your dentist may take additional records to confirm your bite." },
      { q: "Can I see the scan?", a: "Yes. The model builds on the monitor as the scan is taken, and we walk through it with you in English or Spanish. Seeing your own teeth from every angle makes treatment easier to understand." },
    ],
  },

  "cbct-imaging": {
    overviewTitle: "What is CBCT imaging?",
    overview: [
      "Cone beam computed tomography, or CBCT, is a dental X-ray that produces a three-dimensional image instead of a flat picture. An arm rotates once around your head while a cone-shaped beam captures images from many angles, and software combines them into a model of your teeth, jawbone, nerves and sinuses.",
      "Conventional X-rays flatten everything into two dimensions, so overlapping structures hide one another. CBCT separates them. Your dentist can measure the bone where an implant will go, see where a nerve runs beside a wisdom tooth root, or find a root canal a standard film misses.",
      "Highlandtown Dental Group has CBCT 3D imaging in the office at 3715 Eastern Avenue, so the scan is taken at the same visit as your exam, and our general dentists and endodontist review it with you.",
    ],
    optionsTitle: "What it is used for",
    options: [
      { title: "Implant planning", text: "Shows bone height, width and density so an implant can be placed safely away from nerves and sinuses." },
      { title: "Root canal diagnosis", text: "Our endodontist uses it to find extra canals, hidden fractures and small infections a flat X-ray can miss." },
      { title: "Wisdom and impacted teeth", text: "Shows a tooth's exact position relative to the nerve and neighboring roots before removal." },
      { title: "TMJ evaluation", text: "The jaw joints can be viewed in three dimensions when pain, clicking or limited opening is being investigated." },
      { title: "Sinus assessment", text: "Helps when a toothache may be sinus related or an upper implant will sit near the sinus floor." },
      { title: "Surgical and orthodontic planning", text: "Root positions and bone contours guide oral surgery and complex Invisalign cases." },
    ],
    candidates: [
      "You are considering a dental implant and we need to confirm there is enough bone and plan the placement",
      "You have tooth pain a standard X-ray cannot explain, or a root canal that has not settled",
      "A wisdom tooth or other impacted tooth sits close to a nerve or the sinus",
      "You have jaw joint pain, clicking or limited opening",
      "A complex restorative, orthodontic or surgical plan needs measurements a flat image cannot provide",
    ],
    before: [
      "Remove earrings, necklaces, hair clips, glasses and removable dentures, since metal creates streaks on the image",
      "Tell us if you are or could be pregnant so we can decide together whether the scan should wait",
      "There is no need to fast or change medications. Plan to stay very still while the arm rotates; children from age 8 are scanned if they can hold the position",
    ],
    after: [
      "The images are available within minutes, and your dentist reviews them with you on screen",
      "Measurements from the scan feed directly into your plan, such as the size of an implant or the map of a tooth's canals",
      "The scan is kept in your digital chart, so it can be compared with later images or shared with a specialist if you are referred",
    ],
    cost: "CBCT is usually taken because a specific treatment needs it, such as an implant or a complicated root canal, and it is then quoted as part of that treatment plan. Some scans are billed as separate diagnostic imaging, and plans differ in how they cover 3D images. We check your benefits whenever possible, explain any expected cost in writing, accept most major PPO plans and offer CareCredit financing.",
    faqs: [
      { q: "Is CBCT imaging safe?", a: "CBCT uses ionizing radiation, so it is recommended only when the information will change your diagnosis or treatment. The beam is focused on a small area, the exposure is brief, and dental CBCT generally involves a lower dose than a medical CT scan." },
      { q: "How is CBCT different from a regular dental X-ray?", a: "A standard X-ray is a flat shadow of a three-dimensional object, so structures overlap. CBCT captures many angles in one rotation and builds a model that can be sliced and rotated. Routine checkups still use conventional X-rays." },
      { q: "How long does the scan take?", a: "The rotation itself lasts a matter of seconds. Including positioning and removing jewelry, plan on a few minutes in the imaging room. Most of the visit is spent reviewing the result with you." },
      { q: "Does it hurt or feel claustrophobic?", a: "No. You sit or stand upright with your chin on a rest while an arm rotates around your head. Only the chin rest and a forehead support touch you, and you are never enclosed in a tube." },
      { q: "Do I need a CBCT scan at every visit?", a: "No. Routine exams use small conventional X-rays. CBCT is reserved for situations such as implant planning, suspected root fractures, impacted teeth or jaw joint problems, where 3D detail changes how we treat you." },
      { q: "Can the scan be shared with another provider?", a: "Yes. Because the scan is a digital file in your chart, it can be sent to an oral surgeon, orthodontist or physician if you are referred, which avoids repeating the scan elsewhere." },
    ],
  },

  "itero-digital-scanner": {
    overviewTitle: "What is the iTero® digital scanner?",
    overview: [
      "The iTero® scanner is a small handheld wand connected to a cart with a screen. As it passes over your teeth it captures a continuous stream of images and builds an accurate 3D model in real time. It is the device we use for digital impressions, and it is designed to work with Invisalign.",
      "The software can also compare scans from different visits to show wear, movement or gum changes, and for Invisalign patients it can generate a simulation of how your smile may look after treatment, built from your own teeth rather than a stock image.",
      "Highlandtown Dental Group uses iTero for Invisalign planning, crowns, bridges, veneers, retainers and night guards, for adults and children from age 8, and reviews the model with you in English or Spanish.",
    ],
    optionsTitle: "What it is used for",
    options: [
      { title: "Starting Invisalign", text: "A scan of both arches and your bite is the starting point for your aligner plan." },
      { title: "Outcome simulation", text: "Before you commit to aligners, the software can show an approximate preview of how your teeth may look afterward." },
      { title: "Crowns, bridges and veneers", text: "Prepared teeth are captured in fine detail so the laboratory can make a restoration that fits well." },
      { title: "Retainers and night guards", text: "An exact model means an appliance that seats comfortably and holds its position." },
      { title: "Tracking changes", text: "Scans from different visits can be overlaid to reveal wear, movement or recession that develops gradually." },
      { title: "Patient education", text: "Seeing your teeth enlarged on screen makes a chip, a crack or crowding easier to understand." },
    ],
    candidates: [
      "You are interested in Invisalign and want a preview of the possible result before deciding",
      "You are having a crown, bridge or veneers made and an exact record of the prepared teeth is needed",
      "You need a retainer, night guard or other appliance made to fit your bite",
      "You grind your teeth or have receding gums and we want to track changes between visits",
      "You find impression trays uncomfortable or have a sensitive gag reflex",
    ],
    before: [
      "No special preparation is needed. Brush your teeth before the visit if you can",
      "Remove any retainer or partial denture unless we ask you to keep it in",
      "Mention any sensitive areas. The wand does not press on the teeth, and we can pause whenever you like",
    ],
    after: [
      "The model is reviewed with you on screen immediately, and the dentist confirms every surface was captured",
      "For Invisalign the scan is submitted electronically to begin your treatment plan, which we review and refine before your aligners are made",
      "For restorations the file goes straight to the laboratory, and the scan stays in your chart for comparison at future visits",
    ],
    cost: "An iTero scan is taken as part of a larger treatment such as Invisalign or a crown, so it is not usually something you pay for on its own, and the estimate for that treatment accounts for it. Coverage follows your plan's rules for the underlying procedure. We accept most major PPO dental plans, verify benefits in advance and offer CareCredit financing.",
    faqs: [
      { q: "Is the iTero scanner safe?", a: "Yes. iTero captures images with light rather than X-rays, so there is no radiation. It is safe for children, for patients who are pregnant and for repeated scans at different visits." },
      { q: "How is iTero different from 3D digital impressions?", a: "They are the same procedure. iTero is the brand of scanner we use to take digital impressions. It also includes planning tools that work with Invisalign, such as the outcome simulation and scan comparison." },
      { q: "How long does the scan take?", a: "A full scan of both arches and your bite typically takes a few minutes, and a scan for a single crown is quicker. There is no setting time, so you are finished when the model is complete." },
      { q: "Is the Invisalign preview accurate?", a: "The simulation is an approximation built from your scan to show the general direction of treatment. It is a helpful visual, not a guarantee. Your dentist reviews the final plan, and results depend on wearing aligners as directed." },
      { q: "Does the scan taste or feel strange?", a: "No. The wand has a smooth sleeve that rests lightly near the teeth, and there is no material in your mouth. Most people find it more comfortable than impression trays." },
      { q: "Can I get a copy of my scan?", a: "Ask us. The scan is part of your record, and like other records it can be shared with you or another dental office when you request it, for example if you are referred to a specialist." },
    ],
  },

  "paperless-charting": {
    overviewTitle: "How paperless charting works",
    overview: [
      "Paperless charting means your dental record lives in a secure electronic system rather than a paper folder. Your history forms, treatment notes, X-rays, scans, photographs, prescriptions, consents and insurance details are stored in one place, and your dentist opens the whole chart on a screen in the treatment room.",
      "Forms can be completed online before you arrive, so check-in means confirming details rather than filling out a clipboard. Your dentist can place today's X-ray beside one from two years ago to show how a tooth has changed. Notes are typed and timestamped, and records cannot be misplaced or water damaged.",
      "Highlandtown Dental Group is a paperless office. Our patient forms are available online in English and Spanish, and the same chart holds your CBCT images and iTero® scans alongside your treatment notes.",
    ],
    optionsTitle: "What it is used for",
    options: [
      { title: "Online patient forms", text: "New-patient and health history forms are completed from home and land in your chart before you arrive." },
      { title: "One complete record", text: "X-rays, scans, photographs, notes and consents are stored together, so nothing has to be retrieved from another file." },
      { title: "Side-by-side comparison", text: "Images from different years can be displayed together to track a cavity, a bone level or a crack." },
      { title: "Accurate notes and prescriptions", text: "Typed entries and electronic prescriptions reduce transcription errors and illegible handwriting." },
      { title: "Faster referrals and claims", text: "Records and images go to a specialist or your insurer electronically, which shortens the wait for approvals." },
      { title: "Reminders and follow-up", text: "Appointment reminders, recall notices and aftercare instructions can be sent by text or email." },
    ],
    candidates: [
      "You are a new patient and want to complete your paperwork before you arrive",
      "You are returning for a checkup and your dentist is comparing today's findings with earlier X-rays and notes",
      "You are being referred to a specialist, or arriving from another office, and records need to move with you",
      "Your insurance claim or pre-authorization needs supporting images and notes",
      "Your medications or health history have changed and the whole team needs the update at once",
    ],
    before: [
      "Complete your forms online a day or two before your visit, in English or Spanish. If you cannot, arrive a few minutes early to finish them",
      "Have your insurance card, a photo ID and a current list of medications handy while you fill out the forms",
      "If you have records or X-rays from a previous dentist, ask that office to send them to us electronically ahead of time",
    ],
    after: [
      "Your notes, images and any prescriptions are entered into your chart during the visit, so your record is complete when you leave",
      "If treatment is recommended, the written estimate and your insurance information are kept together in the chart for your next visit",
      "If you are referred to a specialist, the relevant records and images are transmitted electronically with your permission",
    ],
    cost: "Paperless charting is not a service you are billed for. It is simply how your records are kept. Where it affects cost is indirectly: complete, accurate records help insurance claims go through smoothly, and electronic pre-authorizations mean you know what your plan is expected to contribute before treatment starts. We accept most major PPO dental plans and offer CareCredit financing.",
    faqs: [
      { q: "Is my information secure?", a: "Electronic dental records are protected by the same federal privacy rules that apply to all health information. Access is limited to team members involved in your care, each signs in with their own credentials, and data is backed up so it cannot be lost the way paper can." },
      { q: "Where do I fill out my forms?", a: "Our patient forms are online in English and Spanish and can be completed on a phone, tablet or computer before your visit. If you would rather do them in the office, arrive a few minutes early." },
      { q: "Who can see my dental record?", a: "Your dentist, our endodontist and the clinical and front-office team members involved in your care. Records leave the practice only with your authorization, for example for a referral or an insurance claim." },
      { q: "Can I get a copy of my records or X-rays?", a: "Yes. You have the right to a copy of your records. Because everything is digital, images and notes can be provided to you or sent to another dental office quickly, without copying and mailing paper." },
      { q: "What happens if the computer system goes down?", a: "Electronic record systems are designed with regular backups, so a problem with one computer does not erase your history. Appointments continue, and notes are entered into the chart once the system is restored." },
      { q: "Is paperless charting better for the environment?", a: "It uses far less paper, printer ink and physical storage than a traditional office, and it eliminates shipping film X-rays and paper records between offices. The bigger benefits for you are accuracy and speed." },
    ],
  },
};
