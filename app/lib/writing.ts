import type { BackdropName } from "../components/backdrop";
import type { PlatformLogo } from "../components/platform-logos";

export type Platform = {
  id: string;
  name: string;
  logo: PlatformLogo;
  /** Your profile or publication. Leave it empty and the card shows without a link. */
  url: string;
  /** Short label on the right of the caption. */
  kind: string;
  description: string;
  backdrop: BackdropName;
  /** Colour of the line that slides in on hover. */
  tint: string;
};

// Where you publish. Add a platform here and give it a logo in
// components/platform-logos.tsx.
export const platforms: Platform[] = [
  {
    id: "substack",
    name: "Substack",
    logo: "substack",
    url: "", // TODO: your Substack, e.g. https://yourname.substack.com
    kind: "Newsletter",
    description: "Essays on building products, sent straight to your inbox.", // TODO: your words
    backdrop: "flame",
    tint: "#ff6719",
  },
  {
    id: "medium",
    name: "Medium",
    logo: "medium",
    url: "", // TODO: your Medium, e.g. https://medium.com/@yourname
    kind: "Articles",
    description: "Engineering write-ups and notes from the work.", // TODO: your words
    backdrop: "ink",
    tint: "#ffffff",
  },
];
