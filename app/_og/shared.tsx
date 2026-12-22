// Shared pieces for the generated share images (app/opengraph-image.tsx and
// app/work/[id]/opengraph-image.tsx). These render with next/og, which
// supports only flexbox and a subset of CSS: every element with more than one
// child needs display: flex.
// Files are read synchronously: an async read would stop Next from generating
// the images once at build time.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { backdrops } from "../components/backdrop";
import type { Project } from "../lib/projects";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export const colors = {
  background: "#ffffff",
  foreground: "#060606",
  muted: "#6f6f6f",
  border: "rgba(0,0,0,0.08)",
};

/** Inter in three weights, from app/_og/fonts. (Geist renders with uneven word gaps here.) */
export function loadFonts() {
  return ([400, 500, 600] as const).map((weight) => ({
    name: "Inter",
    weight,
    style: "normal" as const,
    data: readFileSync(join(process.cwd(), "app/_og/fonts", `Inter-${weight}.ttf`)),
  }));
}

type Media = { kind: "window" | "icon"; src: string };

/**
 * The project's poster frame, screenshot or app icon, as a data URL. Screenshots
 * and icons are imported as static images in lib/projects.ts, so their public
 * file is found by name: public/work/<id>.jpg or public/work/<id>-icon.png.
 */
export function loadMedia(project: Project): Media | null {
  const file = project.video
    ? { kind: "window" as const, path: project.video.poster, type: "image/jpeg" }
    : project.shot
      ? { kind: "window" as const, path: `/work/${project.id}.jpg`, type: "image/jpeg" }
      : project.icon
        ? { kind: "icon" as const, path: `/work/${project.id}-icon.png`, type: "image/png" }
        : null;
  if (!file) return null;
  const data = readFileSync(join(process.cwd(), "public", file.path));
  return { kind: file.kind, src: `data:${file.type};base64,${data.toString("base64")}` };
}

/** The favicon's mark: a black rounded tile with a white O. */
export function Mark({ size: s }: { size: number }) {
  return (
    <div
      style={{
        width: s,
        height: s,
        borderRadius: s * 0.234,
        background: colors.foreground,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: s * 0.56,
          height: s * 0.56,
          borderRadius: "50%",
          border: `${s * 0.11}px solid #ffffff`,
        }}
      />
    </div>
  );
}

/** A project's gradient with its media floating on top, like the work cards. */
export function ProjectPanel({
  project,
  media,
  width,
  height,
  mediaWidth,
}: {
  project: Project;
  media: Media | null;
  width: number;
  height: number;
  /** Width of the floating window, in px. */
  mediaWidth: number;
}) {
  return (
    <div
      style={{
        width,
        height,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundImage: backdrops[project.backdrop].join(", "),
        overflow: "hidden",
      }}
    >
      {media?.kind === "window" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={media.src}
          alt=""
          width={mediaWidth}
          height={mediaWidth * 0.625}
          style={{
            objectFit: "cover",
            objectPosition: "top",
            boxShadow: "0 18px 40px -12px rgba(0,0,0,0.5)",
          }}
        />
      )}
      {media?.kind === "icon" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={media.src} alt="" width={mediaWidth * 0.44} height={mediaWidth * 0.44} />
      )}
    </div>
  );
}
