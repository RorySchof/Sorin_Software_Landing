export const site = {
  name: "Sorin Software",
  tagline: "Independent by design. Selective by choice.",
  location: "Toronto, Canada",
  founder: "Rory Schofield",
  email: "contact@sorinsoftware.com",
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
    title: "Products",
    body: "We build software around ideas worth pursuing, from products developed in-house to opportunities we explore with clients. The aim is to turn promising ideas into thoughtful, lasting products.",
  },
  {
    title: "Partnerships",
    body: "We work alongside businesses and founders to understand what they're trying to achieve and develop software that helps them get there. Good partnerships start with listening and are built on shared ambition.",
  },
  {
    title: "Craft",
    body: "Good software takes more than good code. We bring together thoughtful design, sound engineering and attention to detail, taking responsibility for the work from the first conversation through to launch and beyond.",
  },
] as const;

export const capabilities = [
  {
    title: "Custom software & web applications",
    body: "We create tailored software that brings processes together, removes unnecessary friction and makes complex work easier to manage.",
  },
  {
    title: "AI integration & automation",
    body: "Put AI to work where it creates real value. From reducing repetitive tasks to making information more useful, we find practical ways to make your business more capable.",
  },
  {
    title: "SaaS product development",
    body: "Bring your software idea to market. We work with founders and businesses to shape, build and launch software products, from the first concept through to a complete, operating product.",
  },
  {
    title: "Mobile applications",
    body: "Put useful experiences in people's hands. From customer-facing apps to tools that support teams in the field, we create mobile experiences designed around how people actually use them.",
  },
] as const;

export const projects = [
  {
    id: "clienttempo",
    name: "ClientTempo",
    kind: "Flagship SaaS",
    summary:
      "An AI-powered toolkit for real estate professionals that makes everyday client communication, showings and marketing easier to manage. From preparing thoughtful client replies to turning rough notes into polished follow-ups and reports, ClientTempo helps agents spend less time on administration and more time with their clients.",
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
    id: "sorin-physio",
    name: "Sorin Physio",
    kind: "iPhone app",
    summary:
      "A mobile physiotherapy companion for organizing exercises, managing routines and tracking progress. Reminders, pain check-ins and activity history help people stay engaged with their recovery between appointments.",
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
      "An AI-powered roof assessment application that analyses property images to identify potential damage and support more informed inspection decisions.",
    href: urls.roofInspector,
    linkLabel: "Explore Roof Inspector",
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
  {
    id: "sorin-study",
    name: "Sorin Study",
    kind: "iPhone app",
    summary:
      "A study app designed to help learners organize their studies, manage their learning activities and keep track of their progress.",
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
] as const;
