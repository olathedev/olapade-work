import type { CSSProperties, ReactNode } from "react";
import type { Platform } from "../lib/writing";
import { Backdrop } from "./backdrop";
import { platformLogos } from "./platform-logos";

const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/**
 * A writing platform as a grainy gradient in its brand colour with its logo
 * floating in the middle, like the work cards. Without a url it shows the
 * same card, unlinked, with "Link soon" in place of the label.
 */
export function PlatformCard({ platform }: { platform: Platform }) {
  const Logo = platformLogos[platform.logo];
  const linked = platform.url !== "";

  const face = (
    <>
      <div className="relative aspect-[2/1] overflow-hidden bg-surface">
        <Backdrop name={platform.backdrop} />
        <Logo
          className={`absolute top-1/2 left-1/2 aspect-square w-[13%] -translate-x-1/2 -translate-y-1/2 text-white drop-shadow-[0_10px_16px_rgb(0_0_0/0.35)] transition-transform duration-500 ${ease} group-hover:-translate-y-[calc(50%+6px)]`}
        />
        {linked && (
          <span
            aria-hidden
            className={`absolute inset-x-0 bottom-0 z-10 h-[3px] origin-left scale-x-0 bg-(--tint) transition-transform duration-500 ${ease} group-hover:scale-x-100 group-focus-visible:scale-x-100`}
          />
        )}
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-3">
        <h3 className="text-[14px] font-medium text-foreground">
          {platform.name}
          {linked && (
            <span
              aria-hidden
              className="ml-1 inline-block text-muted opacity-0 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
            >
              ↗
            </span>
          )}
        </h3>
        <span className="shrink-0 text-[12px] text-muted">
          {linked ? platform.kind : "Link soon"}
        </span>
      </div>
      <p className="mt-0.5 line-clamp-2 text-[13px] leading-5 text-muted">
        {platform.description}
      </p>
    </>
  );

  return (
    <article id={`writing-${platform.id}`} className="scroll-mt-6">
      {linked ? (
        <a
          href={platform.url}
          target="_blank"
          rel="noreferrer"
          className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          style={{ "--tint": platform.tint } as CSSProperties}
        >
          {face}
        </a>
      ) : (
        <div className="group block">{face}</div>
      )}
    </article>
  );
}

/** Two platforms a row from tablets up, one on phones. */
export function PlatformGrid({ platforms }: { platforms: Platform[] }): ReactNode {
  return (
    <div className="grid gap-x-4 gap-y-10 sm:grid-cols-2">
      {platforms.map((platform) => (
        <PlatformCard key={platform.id} platform={platform} />
      ))}
    </div>
  );
}
