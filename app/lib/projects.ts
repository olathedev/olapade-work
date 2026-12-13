import type { StaticImageData } from "next/image";
import type { BackdropName } from "../components/backdrop";
import brewstoreIcon from "@/public/work/brewstore-icon.png";
import devfestShot from "@/public/work/devfest-jos.jpg";
import dlaExpressShot from "@/public/work/dla-express.jpg";
import graspShot from "@/public/work/grasp.jpg";
import harborIcon from "@/public/work/harbor-icon.png";
import helloDecemberShot from "@/public/work/hello-december.jpg";
import joppaShot from "@/public/work/joppa.jpg";
import pagrinShot from "@/public/work/pagrin.jpg";
import payzeShot from "@/public/work/payze.jpg";

export type Project = {
  /** Anchor on the homepage, so search can jump to the card. */
  id: string;
  name: string;
  /** Who it was built for or with, when it isn't only yours. */
  org?: string;
  year: number;
  url: string;
  description: string;
  /** Grainy gradient that fills the card. See components/backdrop.tsx. */
  backdrop: BackdropName;
  /** Brand colour, for the line that slides in on hover. */
  tint: string;
  /** Demo clip (16:10) and its first frame, from public/work/. */
  video?: { src: string; poster: string };
  /** A still screenshot, for projects without a clip. */
  shot?: StaticImageData;
  /** An app icon, for apps without a clip or screenshot yet. */
  icon?: StaticImageData;
};

// Shown in this order. Years come from each repo's first commit or the
// project's own pages; descriptions are rewritten from each site's own copy.
export const projects: Project[] = [
  {
    id: "partystack",
    name: "PartyStack",
    year: 2026,
    url: "https://usepartystack.xyz",
    description:
      "Plan events with your crew, sell tickets or take RSVPs, check guests in, and get paid after the night.",
    backdrop: "dusk",
    tint: "#e8306f",
    video: { src: "/work/partystack.mp4", poster: "/work/partystack-poster.jpg" },
  },
  {
    id: "rooli",
    name: "Rooli",
    year: 2026,
    url: "https://rooli.co",
    description:
      "The AI workflow for social media: plan, create, approve, publish, and report across every brand.",
    backdrop: "lilac",
    tint: "#8a5cf5",
    // A carousel of app screens from staging.rooli.co.
    video: { src: "/work/rooli.mp4", poster: "/work/rooli-poster.jpg" },
  },
  {
    id: "dla-express",
    name: "DLA Express",
    org: "ALE Brands",
    year: 2026,
    url: "https://www.dlaxpress.com",
    description:
      "Book, pay for, and track shipments between Nigeria and the USA or Canada in five minutes.",
    backdrop: "sage",
    tint: "#c8ff00",
    shot: dlaExpressShot,
  },
  {
    id: "hello-december",
    name: "Hello December",
    org: "TALYK",
    year: 2026,
    url: "https://hellodecember.talyk.xyz",
    description:
      "TALYK’s December campaign store: limited drops, bank-transfer checkout, and a drive to put 500 shirts into the community.",
    backdrop: "ash",
    tint: "#e8e8e8",
    shot: helloDecemberShot,
  },
  {
    id: "pagrin",
    name: "Pagrin",
    org: "Freelance",
    year: 2026, // TODO: confirm; the site only shows © 2026
    url: "https://pagrin.com",
    description:
      "An AI workforce for banks and fintechs that engages, rewards, and retains every customer, on autopilot.",
    backdrop: "slate",
    tint: "#6f45f3",
    shot: pagrinShot,
  },
  {
    id: "payze",
    name: "Payze",
    org: "with Precious Kayili",
    year: 2026,
    // The product opens on a login screen, so this is the case study.
    url: "https://www.preciouskayili.work/work/payze",
    description:
      "Point of sale and inventory for small shops. Shoppers scan, pay by transfer, and get a receipt right inside WhatsApp.",
    backdrop: "cobalt",
    tint: "#2563eb",
    shot: payzeShot, // from Precious's case study
  },
  {
    id: "devfest-jos",
    name: "DevFest Jos 2026",
    org: "GDG Jos",
    year: 2026,
    url: "https://devfest.gdgjos.com",
    description:
      "The site for the Plateau’s developer festival: tracks, speakers, tickets, and a DP maker for attendees.",
    backdrop: "aurora",
    tint: "#4285f4",
    shot: devfestShot,
  },
  {
    id: "grasp",
    name: "Grasp",
    org: "with Precious Kayili",
    year: 2026,
    // trygrasp.xyz is paused for now, so this is the case study.
    url: "https://www.preciouskayili.work/work/grasp",
    description:
      "The operating system for bootcamps: turns a syllabus, slides, and recordings into narrated, interactive lessons.",
    backdrop: "sepia",
    tint: "#c49a5a",
    shot: graspShot, // from Precious's case study
  },
  {
    id: "joppa",
    name: "Joppa",
    year: 2026, // TODO: confirm; the site only shows © 2026
    url: "https://www.bejoppa.com",
    description:
      "An AI-powered creator marketing platform for brands, musicians, and talent managers to find and work with creators.",
    backdrop: "citrus",
    tint: "#c6f432",
    shot: joppaShot,
  },
  {
    id: "harbor",
    name: "Harbor",
    org: "macOS",
    year: 2026,
    url: "https://github.com/olathedev/harbor",
    description:
      "A menu bar app that lists every local port with the project it belongs to, so you can open, preview or stop it in a click.",
    backdrop: "lagoon",
    tint: "#2aa7e8",
    icon: harborIcon,
  },
  {
    id: "brewstore",
    name: "BrewStore",
    org: "macOS",
    year: 2026,
    url: "https://github.com/olathedev/BrewStore",
    description:
      "An App Store for Homebrew: browse, search, install and update Mac apps and command-line tools without opening Terminal.",
    backdrop: "amber",
    tint: "#f5902a",
    icon: brewstoreIcon,
  },
];

/** How many projects the homepage shows; the rest are on /work. */
export const SELECTED_COUNT = 9;
export const selectedProjects = projects.slice(0, SELECTED_COUNT);
