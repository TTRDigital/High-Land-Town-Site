import type { ServiceDetail } from "../types";

export const details: Record<string, ServiceDetail> = {
  "dental-implants": {
    overview: [
      "A dental implant is a small titanium post placed in the jawbone where a tooth root used to be. Over a few months the bone fuses to it, a process called osseointegration, and the implant becomes a stable foundation for a crown, a bridge or a full set of teeth. Because it is anchored in bone rather than resting on the gums or neighboring teeth, an implant looks, feels and works like a natural tooth.",
      "Implants are the only tooth replacement that also protects the jawbone. When a tooth is lost, the bone around the empty socket slowly shrinks, which can change the shape of your face and loosen nearby teeth. An implant keeps that bone stimulated the way a natural root does.",
      "At Highlandtown Dental Group, implant planning starts with a CBCT scan, a 3D image of your jaw that shows bone volume, nerves and sinuses in detail. That lets us place each implant precisely and tell you up front whether you need any preparatory treatment, such as a bone graft, before the implant goes in.",
    ],
    optionsTitle: "Types of implant treatment",
    options: [
      { title: "Single-tooth implant", text: "One implant and one crown replace one missing tooth without touching the teeth on either side." },
      { title: "Implant-supported bridge", text: "Two or more implants carry a bridge of several teeth, so a longer gap can be filled without an implant for every tooth." },
      { title: "Implant-retained dentures", text: "A removable denture snaps onto a few implants, so it stops slipping and lets you chew with confidence." },
      { title: "Full-arch replacement", text: "A fixed set of teeth attached to several implants replaces every tooth in the upper or lower jaw and is only removed by a dentist." },
      { title: "Bone grafting", text: "If the jaw has thinned after tooth loss, a graft rebuilds enough bone to hold an implant securely. It is done before or at the time of placement." },
      { title: "Temporary teeth while you heal", text: "In suitable cases a temporary crown, bridge or denture covers the gap while the implant integrates, so you are not left without a tooth. Suitability is decided case by case." },
    ],
    candidates: [
      "You are missing one tooth, several teeth or all of your teeth",
      "Your gums are healthy, or gum disease has been treated and is under control",
      "You have enough jawbone to hold an implant, or are willing to have a graft first",
      "You are in good general health and any conditions such as diabetes are well managed",
      "You do not smoke, or are willing to stop while the implant heals",
      "You want a fixed tooth that you brush and floss like your own, rather than a removable appliance",
    ],
    before: [
      "Bring a list of your medications and any medical conditions; some affect how bone heals",
      "Eat a normal meal beforehand unless we have asked you to fast for sedation",
      "Arrange a ride home if sedation is planned",
      "Ask us any question you have about timing, cost or the steps involved. Nothing starts until you are comfortable",
    ],
    after: [
      "Expect mild swelling and tenderness for a few days; over-the-counter pain relief and a cold compress usually manage it",
      "Stick to soft foods for the first week and chew away from the implant site",
      "Keep the area clean with gentle brushing and the rinse we provide; do not use straws or smoke while it heals",
      "Attend your check visits so we can confirm the implant is integrating as planned",
      "Once the final crown is fitted, brush twice a day, floss daily and keep your regular cleanings. Well-cared-for implants can last for decades",
    ],
    cost: "The cost of an implant depends on how many teeth are being replaced, whether a graft is needed and the type of restoration on top. Many PPO dental plans contribute toward part of the treatment, such as the crown, and we check your benefits and give you a written estimate before anything begins. CareCredit financing is available for the balance.",
    faqs: [
      { q: "Are dental implants painful?", a: "Placement is done under local anesthetic, so you should feel pressure but not pain. Most patients describe the days afterward as less uncomfortable than a tooth extraction and manage with over-the-counter pain relief." },
      { q: "How long does the whole process take?", a: "Typically three to six months from placement to final crown, because the bone needs time to fuse to the implant. If a graft is needed first, add a few months. We give you a personal timeline at your consultation." },
      { q: "How long do dental implants last?", a: "The implant itself can last a lifetime with good oral hygiene and regular checkups. The crown on top is subject to normal wear and may need replacing after many years, like any dental restoration." },
      { q: "Am I too old for implants?", a: "There is no upper age limit. What matters is your general health and the condition of your bone and gums, both of which we assess with an exam and a CBCT scan." },
      { q: "What if I do not have enough bone?", a: "A bone graft can rebuild the area so that an implant can be placed securely. We will show you on your 3D scan exactly what is needed and why." },
      { q: "Does insurance cover implants?", a: "Coverage varies by plan. Many PPO plans pay toward part of the treatment, and we verify your benefits and explain your out-of-pocket cost in writing before you decide. Financing through CareCredit is also available." },
    ],
  },
};
