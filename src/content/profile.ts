import type { StaticImageData } from "next/image";

import portrait from "../../public/images/amar.webp";

export type SocialLink = {
  label: string;
  href: string;
};

export type NavLink = {
  href: string;
  label: string;
};

export type ProfilePhoto = {
  src: StaticImageData;
  alt: string;
};

export type Profile = {
  name: string;
  role: string;
  tagline: string;
  about: string;
  aboutRows: readonly string[];
  email: string;
  whatsappHref: string;
  cvHref: string;
  photo: ProfilePhoto;
  socials: SocialLink[];
};

const aboutRows = [
  "I'm Amar, a full-stack developer and final-year Computer Science student (GPA 3.45/4.0) based in Egypt.",
  "I build interfaces with React and Next.js and APIs with Node.js, Express, and MongoDB, and I care as much about how a product is built as how it looks — clear architecture, real security, and code that holds up in production.",
  "My strongest project so far is Dukkan, a clothes store with a staff dashboard: I built its REST API, then directed an AI agent to deliver the React frontend on top of it.",
  "I shipped Areej, a real e-commerce store for a paying client, from database security to the storefront UI.",
  "I'm currently taking on freelance full-stack work.",
] as const;

export const contactIntent = aboutRows[4];

export const navLinks: readonly NavLink[] = [
  { href: "/#about", label: "About" },
  { href: "/#stack", label: "Stack" },
  { href: "/#work", label: "Work" },
  { href: "/#contact", label: "Contact" },
];

export const contactActions = {
  inviteLead: "Let's build something",
  inviteAccent: "together",
  emailLabel: "Email",
  whatsappLabel: "WhatsApp",
  viewCvLabel: "View CV",
} as const;

export const profile: Profile = {
  name: "Amar Ibrahim Fawzy",
  role: "Full-Stack Developer",
  tagline:
    "Full-Stack Developer building real, production-ready products — not tutorials.",
  about: aboutRows.join(" "),
  aboutRows,
  email: "amaribrahimforwork1@gmail.com",
  whatsappHref: "https://wa.me/201014140935",
  cvHref: "/cv/Amar-Ibrahim-CV.pdf",
  photo: {
    src: portrait,
    alt: "Portrait of Amar Ibrahim Fawzy",
  },
  socials: [
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/amar-ibrahim-47961938a",
    },
    {
      label: "GitHub",
      href: "https://github.com/Amaribrahim-1",
    },
  ],
};
