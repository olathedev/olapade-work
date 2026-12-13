// The case study behind each project card, keyed by project id. Every field
// except summary and sections is optional and only shows when it's filled in.
//
// DRAFT: written from the project repos, the live sites and Precious Kayili's
// case studies. Read each one through and put it in your own words; roles
// marked "confirm" are inferred from the git history.

export type ProjectLink = {
  kind: "site" | "github" | "case-study" | "download";
  url: string;
  /** Defaults to the address for a site and "GitHub" for a repo. */
  label?: string;
};

export type CaseStudy = {
  /** One or two sentences under the title. */
  summary: string;
  role?: string;
  timeline?: string;
  team?: string;
  stack?: string[];
  /** Links under the summary. Defaults to the project's site. */
  links?: ProjectLink[];
  sections: { title: string; body: string[] }[];
};

export const caseStudies: Record<string, CaseStudy> = {
  partystack: {
    summary:
      "One app for organisers to plan with their crew, sell tickets, check guests in, and get paid after the night.",
    role: "Product, design + engineering", // confirm
    timeline: "Oct 2026 – now",
    team: "Solo",
    stack: ["Next.js", "Supabase", "Claude API", "Tailwind CSS", "TypeScript"],
    sections: [
      {
        title: "The problem",
        body: [
          "Organisers run a night across group chats, spreadsheets and bank apps: who’s on the crew, who’s been paid, who’s on the list, where the ticket money went.",
          "And plenty of events never sell a ticket at all. A wedding, a birthday at home, a company retreat still need a plan, a budget and a guest list.",
        ],
      },
      {
        title: "What I built",
        body: [
          "PartyStack puts running the event first and makes ticketing optional. Each event gets a plan and run of show, a crew with roles, budgets and expenses, and a guest list with RSVPs or invites.",
          "When there are tickets, organisers design them, sell them on the event’s own page and scan guests in at the door. After the event, the ticket money is paid out to them.",
        ],
      },
      {
        title: "Under the hood",
        body: [
          "Gigi, an assistant built on Claude, helps with planning and keeps the event on track. Behind the app, an admin console handles payouts, fees, plans and access.",
        ],
      },
    ],
  },

  rooli: {
    summary:
      "An AI workflow for social media teams: plan, create, approve, publish and report across every brand.",
    role: "Frontend engineering", // confirm
    team: "With the Rooli team",
    stack: ["Next.js", "TanStack Query", "Zustand", "Motion", "Tailwind CSS"],
    sections: [
      {
        title: "The product",
        body: [
          "Rooli brings a social team’s whole week into one place: an AI assistant to decide what to post, a composer, a content calendar for scheduling, approvals, a shared inbox and analytics across every connected account.",
        ],
      },
      {
        title: "My part",
        body: [
          "I work on the Rooli web app’s frontend alongside the team.",
        ],
      },
    ],
  },

  "dla-express": {
    summary:
      "Book, pay for, and track shipments between Nigeria and the USA or Canada, in about five minutes.",
    role: "Full-stack engineering", // confirm
    timeline: "Oct 2026 – now",
    team: "ALE Brands",
    stack: ["Next.js", "TanStack Query", "Express", "Tailwind CSS", "TypeScript"],
    sections: [
      {
        title: "The problem",
        body: [
          "Sending a box between Lagos and Baltimore usually means phone calls, quotes over WhatsApp and guessing at customs fees.",
        ],
      },
      {
        title: "What we built",
        body: [
          "DLA Express turns it into a booking. Customers get a price by weight and route before they commit, book a pickup or drop-off, pay online and get a tracking number in minutes. Customs and handling are shown separately, so there are no surprises on arrival.",
          "It’s three pieces: the customer web app, an Express API behind it, and a command center the operations team uses to run every shipment.",
        ],
      },
    ],
  },

  "hello-december": {
    summary:
      "TALYK’s December campaign store: limited drops, bank-transfer checkout, and a drive to put 500 shirts into the community.",
    role: "Engineering", // confirm
    timeline: "Dec 2026",
    team: "For TALYK",
    stack: ["Next.js", "Supabase", "Postgres", "Motion", "Tailwind CSS"],
    sections: [
      {
        title: "The campaign",
        body: [
          "HELLO DECEMBER is TALYK’s end-of-year drop: limited products on a countdown, plus the TALYK 500, which lets people sponsor shirts for the community.",
        ],
      },
      {
        title: "How it works",
        body: [
          "Shoppers fill a cart and pay by bank transfer before a deadline, then upload their receipt. Sponsors can pay for shirts the same way.",
          "The rules that matter, like pricing, promos, stock reservations and payment deadlines, live in Postgres functions. Tables are locked with row-level security, so the public can only call those functions, and receipts sit in private storage.",
        ],
      },
    ],
  },

  pagrin: {
    summary:
      "An AI workforce for banks and fintechs that engages, rewards, and retains every customer, on autopilot.",
    role: "Landing page, freelance",
    team: "For the Pagrin team",
    stack: ["Next.js"],
    sections: [
      {
        title: "The product",
        body: [
          "Pagrin gives banks, fintechs and stablecoin neobanks a team of agents for loyalty: they enrich transactions, run an always-on campaign for each customer and fulfil rewards, white-labelled inside the institution’s own app.",
          "Its first release is a travel concierge that plans, books and pays for travel with points and cash, on top of a universal checkout that orders from any website through one interface.",
        ],
      },
      {
        title: "What I built",
        body: [
          "I built Pagrin’s landing page as a freelancer for the team. It walks banks and fintechs through a deep product, from the layers of its agentic OS to agentic commerce and always-on campaigns, and points them to the team or the API docs.",
        ],
      },
    ],
  },

  payze: {
    summary: "Point of sale and inventory for small shops, with self-checkout inside WhatsApp.",
    timeline: "Jun – Jul 2026, 2 weeks",
    team: "With Precious Kayili",
    links: [
      { kind: "site", url: "https://usepayze.xyz" },
      {
        kind: "case-study",
        url: "https://www.preciouskayili.work/work/payze",
        label: "Precious’s case study",
      },
    ],
    sections: [
      {
        title: "The problem",
        body: [
          "A corner shop already has its customers on WhatsApp and its money arriving by bank transfer. What it doesn’t have is a till that knows its stock, or an easy way to match a transfer to a sale.",
        ],
      },
      {
        title: "Checkout in a chat",
        body: [
          "A shopper texts the shop’s code, scans barcodes into a cart and gets an account number for that one order. When the transfer lands, Payze matches it and sends a receipt with an invoice link. No app to install, no card machine.",
        ],
      },
      {
        title: "The till",
        body: [
          "On the shop’s side, the till runs on a laptop and a phone camera: scan or tap products, add a discount, take cash or a transfer, and stock updates as you sell.",
        ],
      },
    ],
  },

  "devfest-jos": {
    summary:
      "The site for the Plateau’s developer festival: tracks, speakers, tickets, and a DP maker for attendees.",
    role: "Design + engineering", // confirm
    timeline: "2024 – now",
    team: "For GDG Jos",
    links: [
      { kind: "site", url: "https://devfest.gdgjos.com" },
      { kind: "github", url: "https://github.com/olathedev/gdg-jos-website-v1" },
    ],
    stack: ["Next.js", "Framer Motion", "Paystack", "Resend", "Tailwind CSS"],
    sections: [
      {
        title: "The event",
        body: [
          "DevFest Jos brings the Plateau’s tech community together for a day of talks and workshops on Google technologies. The 2026 edition is about building for the agentic era.",
        ],
      },
      {
        title: "What the site does",
        body: [
          "It carries the whole event: five tracks, the speaker lineup, calls for speakers and sponsors, and an FAQ. Tickets are sold with Paystack and confirmed by email, and a DP maker lets attendees make a profile picture to share that they’re going.",
        ],
      },
    ],
  },

  grasp: {
    summary: "The operating system for bootcamps.",
    timeline: "Jun 2026 – now",
    team: "With Precious Kayili",
    // trygrasp.xyz is paused, so only the case study for now.
    links: [
      {
        kind: "case-study",
        url: "https://www.preciouskayili.work/work/grasp",
        label: "Precious’s case study",
      },
    ],
    sections: [
      {
        title: "The problem",
        body: [
          "Instructors have great material and no time to turn it into something learners can work through on their own.",
        ],
      },
      {
        title: "How it works",
        body: [
          "Instructors upload a syllabus, slides, PDFs or recordings, and Grasp drafts narrated lessons with checks and exercises that they shape with an AI partner.",
          "Learners write and run real code inside the lesson, get feedback tied to its goals and can talk to a voice tutor in real time. Then Grasp runs the cohort and shows instructors who’s on track and who’s at risk.",
        ],
      },
    ],
  },

  joppa: {
    summary:
      "An AI-powered creator marketing platform for brands, musicians, and talent managers.",
    sections: [
      {
        title: "The product",
        body: [
          "Brands search for creators by niche, platform, location and audience, vet them with analytics on performance and past collaborations, and receive proposals from creators who want to work with them.",
          "Creators get the other side: brands to work with, a click away.",
        ],
      },
    ],
  },

  harbor: {
    summary:
      "Every local port, one click away: a tiny menu bar app that shows what’s listening on your Mac, and lets you open, preview or stop it.",
    role: "Design + engineering",
    timeline: "Dec 2026",
    team: "Solo",
    stack: ["Swift", "SwiftUI", "AppKit", "WebKit"],
    links: [
      { kind: "github", url: "https://github.com/olathedev/harbor" },
      {
        kind: "download",
        url: "https://github.com/olathedev/harbor/releases/latest",
        label: "Download for Mac",
      },
    ],
    sections: [
      {
        title: "The problem",
        body: [
          "Run five dev servers and you lose track of which one is on :3000. The usual tools give you process IDs, not projects.",
        ],
      },
      {
        title: "What it does",
        body: [
          "Harbor sits in the menu bar, counts the dev servers you have running and lists every listening port with the project it belongs to, like “3000 dlaexpress Next.js”. It reads each process’s folder and command to get there, and tags frameworks from Next.js and Vite to Rails, Postgres and Docker.",
          "Click a server to open it in the browser or preview it in a small built-in window. Stopping one asks you to confirm first, and system listeners like AirPlay are tucked away so the list stays about your work.",
        ],
      },
    ],
  },

  brewstore: {
    summary:
      "An App Store for Homebrew: browse, search, install and update Mac apps and command-line tools without opening Terminal.",
    role: "Design + engineering",
    timeline: "Dec 2026",
    team: "Solo",
    stack: ["Swift", "SwiftUI", "AppKit", "Swift Package Manager"],
    links: [
      { kind: "github", url: "https://github.com/olathedev/BrewStore" },
      {
        kind: "download",
        url: "https://github.com/olathedev/BrewStore/releases/latest",
        label: "Download for Mac",
      },
    ],
    sections: [
      {
        title: "The idea",
        body: [
          "Homebrew has around 16,000 apps and command-line tools, but finding, installing and updating them means living in Terminal. BrewStore gives it the feel of the App Store.",
        ],
      },
      {
        title: "What it does",
        body: [
          "Discover rotates through the month’s top apps, taking its colour from each icon, with shelves of trending and hand-picked apps below. Search covers the whole catalogue, Library shows what’s installed, and Updates lets you update one package or everything.",
          "Commands run one at a time from a queue. While brew works, a floating capsule shows the current step, and a terminal drawer has the full coloured log.",
        ],
      },
    ],
  },
};
