// Soft, grainy gradient backgrounds for the work cards. Each one is a few
// layered gradients: a light patch, a dark corner, and a base wash.

export const backdrops = {
  // Muted green with a darker right side.
  sage: [
    "radial-gradient(110% 90% at 20% 15%, #87a775 0%, transparent 60%)",
    "radial-gradient(80% 90% at 105% 60%, #34502f 0%, transparent 65%)",
    "radial-gradient(90% 70% at 70% 110%, #3e5a37 0%, transparent 70%)",
    "linear-gradient(170deg, #739863 0%, #5f8455 55%, #4a6b42 100%)",
  ],
  // Cream and tan fading down into dark brown.
  sepia: [
    "radial-gradient(70% 55% at 0% 15%, #c9a061 0%, transparent 70%)",
    "radial-gradient(80% 60% at 75% 10%, #e6e1d2 0%, transparent 70%)",
    "radial-gradient(100% 65% at 0% 105%, #1a110b 0%, transparent 70%)",
    "radial-gradient(70% 55% at 85% 95%, #7a4a24 0%, transparent 70%)",
    "linear-gradient(180deg, #dcd4bf 0%, #b89a72 50%, #5a3b22 80%, #2a1a10 100%)",
  ],
  // Sunset orange through pink into plum.
  dusk: [
    "radial-gradient(80% 60% at 10% 0%, #f2a65a 0%, transparent 65%)",
    "radial-gradient(90% 70% at 90% 20%, #e8607f 0%, transparent 70%)",
    "radial-gradient(120% 80% at 30% 110%, #1f1328 0%, transparent 70%)",
    "linear-gradient(170deg, #e9876a 0%, #b8446b 45%, #4b2148 80%, #1d1222 100%)",
  ],
  // Pale lavender through violet into deep indigo.
  lilac: [
    "radial-gradient(90% 70% at 15% 5%, #dccfff 0%, transparent 65%)",
    "radial-gradient(80% 70% at 100% 40%, #8a5cf5 0%, transparent 70%)",
    "radial-gradient(120% 70% at 20% 110%, #1e1640 0%, transparent 70%)",
    "linear-gradient(170deg, #c4b2f7 0%, #9a7be8 45%, #5a3fb0 75%, #251a4f 100%)",
  ],
  // Peach and coral into oxblood.
  ember: [
    "radial-gradient(90% 60% at 80% 5%, #f6e3d6 0%, transparent 70%)",
    "radial-gradient(70% 60% at 0% 30%, #ef8a6a 0%, transparent 70%)",
    "radial-gradient(120% 70% at 10% 110%, #2a0f0f 0%, transparent 70%)",
    "linear-gradient(175deg, #f1cdb8 0%, #e2725f 45%, #8e2b2c 75%, #331112 100%)",
  ],
  // Chartreuse into olive and near-black green.
  moss: [
    "radial-gradient(80% 60% at 15% 5%, #c9d97a 0%, transparent 65%)",
    "radial-gradient(120% 80% at 80% 110%, #121a0c 0%, transparent 70%)",
    "linear-gradient(170deg, #a9bd5e 0%, #6f8a3a 45%, #33461f 80%, #151d0e 100%)",
  ],
  // Cool fog into slate.
  slate: [
    "radial-gradient(90% 70% at 80% 0%, #e3e7ea 0%, transparent 70%)",
    "radial-gradient(120% 70% at 0% 110%, #1b2229 0%, transparent 70%)",
    "linear-gradient(175deg, #c9d0d6 0%, #8d9aa5 45%, #4a5662 80%, #1f262d 100%)",
  ],
  // Pale warm stone.
  sand: [
    "radial-gradient(90% 70% at 20% 0%, #f3efe7 0%, transparent 70%)",
    "radial-gradient(100% 70% at 100% 100%, #8c7c66 0%, transparent 70%)",
    "linear-gradient(170deg, #e8e1d4 0%, #cfc3ae 55%, #a8977c 100%)",
  ],
  // Black and white: light grey into near-black.
  ash: [
    "radial-gradient(90% 70% at 15% 0%, #dcdcd9 0%, transparent 65%)",
    "radial-gradient(120% 80% at 90% 110%, #0d0d0d 0%, transparent 70%)",
    "linear-gradient(170deg, #b5b4b0 0%, #7c7b78 45%, #3a3a39 80%, #151515 100%)",
  ],
  // Pale sky through cobalt into navy.
  cobalt: [
    "radial-gradient(90% 70% at 85% 0%, #dbe7ff 0%, transparent 65%)",
    "radial-gradient(80% 70% at 0% 50%, #2f6bff 0%, transparent 70%)",
    "radial-gradient(120% 70% at 30% 110%, #0a1a4a 0%, transparent 70%)",
    "linear-gradient(170deg, #a9c2fb 0%, #4f7ff0 45%, #1f43b8 75%, #0c1b52 100%)",
  ],
  // Night blue with a cyan and green glow.
  aurora: [
    "radial-gradient(100% 85% at 15% 5%, #4fc3f7 0%, transparent 60%)",
    "radial-gradient(90% 80% at 95% 35%, #2f8f6f 0%, transparent 65%)",
    "radial-gradient(120% 80% at 50% 110%, #05070f 0%, transparent 70%)",
    "linear-gradient(170deg, #1c3a6b 0%, #12234a 50%, #0a1128 100%)",
  ],
  // Pale lemon into lime, with a dark olive corner.
  citrus: [
    "radial-gradient(90% 70% at 20% 0%, #fbffe0 0%, transparent 65%)",
    "radial-gradient(80% 70% at 100% 60%, #b8e62a 0%, transparent 70%)",
    "radial-gradient(110% 70% at 0% 110%, #4c5a12 0%, transparent 70%)",
    "linear-gradient(170deg, #f1f8b8 0%, #d9ef6a 45%, #a6c62c 80%, #5d6e17 100%)",
  ],
  // Substack orange: peach light into burnt orange.
  flame: [
    "radial-gradient(90% 70% at 15% 0%, #ffd2b0 0%, transparent 65%)",
    "radial-gradient(80% 70% at 100% 50%, #ff6719 0%, transparent 70%)",
    "radial-gradient(120% 75% at 20% 110%, #3a1306 0%, transparent 70%)",
    "linear-gradient(170deg, #ffb27f 0%, #ff7a2e 45%, #c4440c 78%, #4a1a08 100%)",
  ],
  // Near-black with a soft grey light, like printed ink.
  ink: [
    "radial-gradient(80% 60% at 20% 0%, #62625f 0%, transparent 65%)",
    "radial-gradient(120% 80% at 90% 110%, #000000 0%, transparent 70%)",
    "linear-gradient(170deg, #3a3a38 0%, #1f1f1e 50%, #0b0b0b 100%)",
  ],
  // Aqua mist into ocean blue and deep navy.
  lagoon: [
    "radial-gradient(90% 70% at 15% 0%, #c4f1f6 0%, transparent 65%)",
    "radial-gradient(80% 70% at 100% 45%, #2a8fd8 0%, transparent 70%)",
    "radial-gradient(120% 75% at 30% 110%, #071a33 0%, transparent 70%)",
    "linear-gradient(170deg, #8fd9ea 0%, #3d92cf 45%, #164a85 78%, #0a2244 100%)",
  ],
  // Cream into caramel and espresso.
  amber: [
    "radial-gradient(90% 70% at 85% 0%, #f8e6c6 0%, transparent 65%)",
    "radial-gradient(80% 70% at 0% 45%, #d98a3a 0%, transparent 70%)",
    "radial-gradient(120% 75% at 40% 110%, #1e0f06 0%, transparent 70%)",
    "linear-gradient(170deg, #efcf9f 0%, #c98340 45%, #7a3f16 78%, #2a160a 100%)",
  ],
} as const;

export type BackdropName = keyof typeof backdrops;

/** Fills its positioned parent with a gradient and film grain. */
export function Backdrop({ name }: { name: BackdropName }) {
  return (
    <div
      aria-hidden
      className="absolute inset-0"
      style={{ backgroundImage: backdrops[name].join(", ") }}
    >
      {/* Grain looks coarser on standard-density screens, so it is lighter there. */}
      <div className="grain absolute inset-0 opacity-60 mix-blend-overlay [@media(max-resolution:1.5dppx)]:opacity-40" />
    </div>
  );
}
