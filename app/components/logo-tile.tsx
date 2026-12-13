import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

type Tile = {
  /** Image in /public. Or pass an SVG as children instead. */
  src?: string;
  /** Tile colour behind the logo. */
  bg?: string;
  /** Space around the logo, as a percentage of the tile. */
  inset?: number;
  children?: ReactNode;
};

// The ::after hairline sits on top of the logo, so a white tile still has an edge on a white page.
const tileBase =
  "inline-block size-[1.2em] shrink-0 overflow-hidden rounded-[0.28em] shadow-[0_2px_6px_-2px_rgb(0_0_0/0.25)] after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-black/10 dark:after:border-white/15";

function TileFace({ src, inset = 0, children }: Tile) {
  if (!src) return children;
  return (
    <Image
      src={src}
      alt=""
      fill
      sizes="48px"
      className="object-contain"
      style={{ padding: `${inset}%` }}
    />
  );
}

/** A small rounded app-icon tile that sits in a line of text and scales with the font size. */
export function LogoTile(tile: Tile) {
  return (
    <span
      aria-hidden
      className={`${tileBase} relative mr-[0.3em] align-[-0.25em]`}
      style={{ background: tile.bg ?? "#ffffff" }}
    >
      <TileFace {...tile} />
    </span>
  );
}

/**
 * Several tiles fanned out like a hand of cards, for a company with more
 * than one product. They spread a little further when the group is hovered.
 */
export function LogoFan({ tiles }: { tiles: Tile[] }) {
  const step = 0.9; // em between tiles
  const middle = (tiles.length - 1) / 2;
  const tilt = 10 / Math.max(tiles.length - 1, 1); // degrees between neighbouring tiles
  return (
    <span
      aria-hidden
      className="relative mr-[0.45em] inline-block h-[1.2em] align-[-0.25em]"
      style={{ width: `${1.2 + step * (tiles.length - 1)}em` }}
    >
      {tiles.map((tile, i) => (
        <span
          key={i}
          className={`${tileBase} absolute top-0 translate-x-0 rotate-(--angle) ring-2 ring-background transition-transform duration-300 ease-out group-hover:translate-x-[calc(var(--offset)*0.2em)] group-hover:rotate-[calc(var(--angle)*2)]`}
          style={
            {
              left: `${i * step}em`,
              background: tile.bg ?? "#ffffff",
              "--angle": `${(i - middle) * tilt}deg`,
              "--offset": i - middle,
            } as CSSProperties
          }
        >
          <TileFace {...tile} />
        </span>
      ))}
    </span>
  );
}
