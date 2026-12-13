"use client";

import { useEffect, useState } from "react";
import type { NowPlaying as Status } from "../lib/spotify";
import { SpotifyIcon } from "./icons";

const POLL_MS = 30_000;

export function NowPlaying() {
  // null until the first answer arrives.
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    let stopped = false;
    let inFlight = false;
    let timer: number | undefined;

    async function update() {
      // Only poll while the tab is visible; coming back to the tab polls right away.
      if (inFlight || stopped || document.visibilityState !== "visible") return;
      inFlight = true;
      window.clearTimeout(timer);
      try {
        const res = await fetch("/api/now-playing");
        const next: Status = res.ok ? await res.json() : { playing: false };
        if (!stopped) setStatus(next);
      } catch {
        if (!stopped) setStatus({ playing: false });
      } finally {
        inFlight = false;
      }
      if (!stopped) timer = window.setTimeout(update, POLL_MS);
    }

    void update();
    document.addEventListener("visibilitychange", update);
    return () => {
      stopped = true;
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  const playing = status?.playing === true;

  return (
    <p className="mt-6 flex items-center gap-3 text-muted">
      <SpotifyIcon
        className={`size-4 shrink-0 transition-colors duration-500 ${playing ? "text-[#1db954]" : ""}`}
      />
      {/* Hidden until loaded, so it doesn't flash "not listening" before a song appears. */}
      <span
        aria-hidden={!status}
        className={`min-w-0 truncate transition-opacity duration-300 ${status ? "opacity-100" : "opacity-0"}`}
      >
        {status?.playing ? (
          <>
            listening to{" "}
            <a href={status.url} target="_blank" rel="noreferrer" className="link">
              {status.title}
            </a>{" "}
            by {status.artist}
          </>
        ) : (
          "not listening to anything rn"
        )}
      </span>
    </p>
  );
}
