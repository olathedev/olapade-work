// Your details, in one place. Placeholders are marked TODO.
export const site = {
  name: "Olapade",
  fullName: "Michael Olapade Ojedeji",
  // Other ways people search for you. Used only in structured data for search engines.
  alternateNames: [
    "Michael Ojedeji",
    "Micheal Ojedeji",
    "Micheal Olapade Ojedeji",
    "Olapade Michael",
    "Olapade Ojedeji",
    "Ola Michael",
    "Ola Micheal",
  ],
  role: "Product Engineer",
  location: "Lagos, Nigeria",
  timeZone: "Africa/Lagos", // IANA zone for the header clock
  url: "https://olapade.work", // canonical origin, no trailing slash
  email: "hello@olapade.work",
  x: "olathedev", // TODO: confirm your X handle
  github: "olathedev",
  // "Lately that has meant …" on the homepage. An empty url shows the name without a link.
  lately: {
    partystack: { name: "PartyStack", url: "https://usepartystack.xyz" },
    aleBrands: { name: "ALE Brands", url: "" }, // TODO: add its website
    rooli: { name: "Rooli", url: "https://rooli.co" },
  },
  nav: [
    { href: "/", label: "home", keywords: "start index" },
    { href: "/work", label: "work", keywords: "projects portfolio" },
    { href: "/writing", label: "writing", keywords: "blog posts articles notes essays" },
  ],
} as const;
