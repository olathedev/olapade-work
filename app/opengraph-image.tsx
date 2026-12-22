import { ImageResponse } from "next/og";
import { colors, loadFonts, loadMedia, Mark, ProjectPanel, size as imageSize } from "./_og/shared";
import { selectedProjects } from "./lib/projects";
import { site } from "./site";

// The first four selected projects, in a row along the bottom.
const featured = selectedProjects.slice(0, 4);

export const alt = `${site.fullName} (${site.name}), ${site.role.toLowerCase()} in ${site.location}, with ${featured.map((p) => p.name).join(", ")}.`;
export const size = imageSize;
export const contentType = "image/png";

const CARD = { width: 264, height: 272 };
const GAP = 16;
// How far the cards run past the bottom edge.
const BLEED = 40;

export default async function Image() {
  const fonts = loadFonts();
  const media = featured.map(loadMedia);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          paddingTop: 64,
          background: colors.background,
          color: colors.foreground,
          fontFamily: "Inter",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Mark size={60} />
          <div
            style={{
              marginTop: 28,
              fontSize: 96,
              fontWeight: 600,
              lineHeight: 1,
              letterSpacing: "-0.04em",
            }}
          >
            {site.name}
          </div>
          <div style={{ marginTop: 18, fontSize: 30, color: colors.muted }}>
            {`${site.role} · ${site.location}`}
          </div>
        </div>

        <div style={{ display: "flex", gap: GAP, marginBottom: -BLEED }}>
          {featured.map((project, i) => (
            <ProjectPanel
              key={project.id}
              project={project}
              media={media[i]}
              width={CARD.width}
              height={CARD.height}
              mediaWidth={CARD.width * 0.84}
            />
          ))}
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
