export const site = {
  name: "Sorin Software",
  tagline: "Independent by design. Selective by choice.",
  location: "Toronto, Canada",
  founder: "Rory Schofield",
  email: "roryschofield@gmail.com",
  title: "Sorin Software — Independent software studio in Toronto",
  description:
    "Sorin Software is a founder-led studio in Toronto. We build our own software products and partner with businesses and founders to create useful, working software.",
} as const;

export const urls = {
  linkedin: "https://www.linkedin.com/in/roryschofield/",
  github: "https://github.com/RorySchof",
  clientTempo: "https://www.clienttempo.com/",
  roofInspector: "https://roof-inspector-five.vercel.app/",
  sorinStudy: "https://apps.apple.com/us/app/sorin-study/id6772776460",
} as const;

export const navigation = [
  { href: "#studio", label: "Studio" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
] as const;

export const outcomes = [
  {
    title: "Clearer operations",
    body: "Turn a workflow that lives in inboxes, spreadsheets, and memory into software that fits the way the work is actually done.",
  },
  {
    title: "Working products",
    body: "Take an idea past the first screen and into a product people can sign into, return to, and rely on.",
  },
  {
    title: "Software that lasts",
    body: "Build with launch in mind: readable, maintainable, and useful after the first version is in someone’s hands.",
  },
] as const;

export const capabilities = [
  {
    title: "Custom software and web applications",
    body: "Turn a specific workflow into software that fits the work. That can mean a first version, or careful improvements to an application that already exists.",
  },
  {
    title: "SaaS product development",
    body: "Build a product people can sign into, use regularly, and rely on. The goal is a working service, not a demo that stops at the first screen.",
  },
  {
    title: "Mobile applications",
    body: "Make a focused app that is easy to return to. Clear routines, readable progress, and everyday use matter more than a long feature list.",
  },
  {
    title: "AI integration and automation",
    body: "Add AI where it saves time or helps someone take a better next step. Results should be reviewable, and the product still has to work when the model is imperfect.",
  },
] as const;

export const projects = [
  {
    id: "clienttempo",
    name: "ClientTempo",
    kind: "Flagship SaaS",
    summary:
      "A commercial platform for real estate professionals. Everyday writing — client replies, showing notes, open houses, and listings — becomes a draft the agent can review before sending.",
    href: urls.clientTempo,
    linkLabel: "Visit ClientTempo",
    image: {
      src: "/work/clienttempo-dashboard.png",
      mobileSrc: "/work/clienttempo-dashboard-mobile.png",
      alt: "ClientTempo workspace showing tools for client replies, showing notes, open-house notes, listing generation, and real-estate questions.",
      width: 2464,
      height: 1750,
      mobileWidth: 780,
      mobileHeight: 2640,
      frame: "wide",
    },
  },
  {
    id: "sorin-study",
    name: "Sorin Study",
    kind: "iPhone app",
    summary:
      "A launched study and habit-tracking app. People plan sessions, record daily progress, and keep a routine going.",
    href: urls.sorinStudy,
    linkLabel: "View on the App Store",
    image: {
      src: "/work/sorin-study-home.png",
      mobileSrc: "/work/sorin-study-home.png",
      alt: "Sorin Study on iPhone, showing a daily check-in with study sessions and progress.",
      width: 1290,
      height: 2796,
      mobileWidth: 1290,
      mobileHeight: 2796,
      frame: "phone",
    },
  },
  {
    id: "sorin-physio",
    name: "Sorin Physio",
    kind: "iPhone app",
    summary:
      "A working app for physiotherapy and exercise tracking. People organize their exercises, log daily progress, and keep a routine going.",
    href: null,
    linkLabel: null,
    image: {
      src: "/work/sorin-physio-home.png",
      mobileSrc: "/work/sorin-physio-home.png",
      alt: "Sorin Physio showing today's exercises, weekly completion, and a scheduled knee flexion routine.",
      width: 390,
      height: 836,
      mobileWidth: 390,
      mobileHeight: 836,
      frame: "phone",
    },
  },
  {
    id: "roof-inspector",
    name: "Roof Inspector",
    kind: "Applied AI",
    summary:
      "A computer vision prototype that screens a roof photograph for possible damage. Machine learning applied to a practical visual check.",
    href: urls.roofInspector,
    linkLabel: "Open the prototype",
    image: {
      src: "/work/roof-inspector-desktop.png",
      mobileSrc: "/work/roof-inspector-desktop.png",
      alt: "Roof Inspector upload screen asking for a roof photograph to screen for possible repair.",
      width: 2880,
      height: 1800,
      mobileWidth: 2880,
      mobileHeight: 1800,
      frame: "wide",
    },
  },
] as const;
