/**
 * A band of soft colour in the style of the project cards' backgrounds:
 * a warm-to-cool wash with three glowing fields drifting slowly over it and
 * film grain on top. It fades into the page at the top edge. Pure CSS; the
 * drift stops for people who ask for reduced motion.
 */
export function Flow({ className = "" }: { className?: string }) {
  const field = "absolute -inset-1/4 will-change-transform";
  return (
    <div
      aria-hidden
      className={`relative overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,rgb(0_0_0/0.04)_25%,rgb(0_0_0/0.18)_45%,rgb(0_0_0/0.45)_65%,rgb(0_0_0/0.8)_85%,black_100%)] ${className}`}
    >
      {/* Base wash: sunset orange through pink and violet into cobalt. */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(100deg, #f2a65a 0%, #e8607f 28%, #8a5cf5 62%, #2f6bff 100%)",
        }}
      />
      <div
        className={`${field} motion-safe:animate-flow-a`}
        style={{ backgroundImage: "radial-gradient(30% 50% at 28% 62%, #ffd9bd 0%, transparent 70%)" }}
      />
      <div
        className={`${field} motion-safe:animate-flow-b`}
        style={{ backgroundImage: "radial-gradient(34% 55% at 70% 58%, #e3d8ff 0%, transparent 70%)" }}
      />
      <div
        className={`${field} motion-safe:animate-flow-c`}
        style={{ backgroundImage: "radial-gradient(40% 60% at 50% 105%, #1d1222 0%, transparent 70%)" }}
      />
      {/* Softer in dark mode so it doesn't glare against the page. */}
      <div className="absolute inset-0 bg-black/0 dark:bg-black/30" />
      <div className="grain absolute inset-0 opacity-60 mix-blend-overlay" />
    </div>
  );
}
