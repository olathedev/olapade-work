// App-icon tiles for the products named in the homepage intro.
import { LogoTile } from "./logo-tile";
import { PartyStackLogo } from "./partystack-logo";
import { RooliMark } from "./rooli-mark";

/** Tile settings for logos that are images, also used by <LogoFan>. */
export const brandaleTile = { src: "/logos/brandale.png", inset: 14 };
export const dlaExpressTile = { src: "/logos/dla-express.png", bg: "#c8ff00" };

export const marks = {
  partystack: () => (
    <LogoTile bg="#17141F">
      <PartyStackLogo className="size-full" />
    </LogoTile>
  ),
  rooli: () => (
    <LogoTile bg="#8a5cf5">
      <RooliMark className="size-full p-[22%] text-white" />
    </LogoTile>
  ),
};

