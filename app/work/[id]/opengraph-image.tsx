import { ImageResponse } from "next/og";
import { colors, loadFonts, loadMedia, Mark, ProjectPanel, size as imageSize } from "../../_og/shared";
import { caseStudies } from "../../lib/case-studies";
import { projects } from "../../lib/projects";
import { site } from "../../site";

export const alt = `A case study by ${site.fullName}`;
export const size = imageSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

const PANEL_WIDTH = 660;

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) return new Response("Not found", { status: 404 });

  const fonts = loadFonts();
  const media = loadMedia(project);
  const summary = caseStudies[id]?.summary ?? project.description;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: colors.background,
          color: colors.foreground,
          fontFamily: "Inter",
        }}
      >
        <div
          style={{
            width: size.width - PANEL_WIDTH,
            padding: "60px 56px 60px 64px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Mark size={52} />
            <div style={{ fontSize: 24, fontWeight: 500, color: colors.muted }}>
              {site.url.replace("https://", "")}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: 15,
                fontWeight: 500,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: colors.muted,
              }}
            >
              {project.org ? `${project.org} · ${project.year}` : `Case study · ${project.year}`}
            </div>
            <div
              style={{
                marginTop: 14,
                fontSize: 64,
                fontWeight: 600,
                lineHeight: 1.04,
                letterSpacing: "-0.035em",
              }}
            >
              {project.name}
            </div>
            <div
              style={{
                marginTop: 18,
                fontSize: 24,
                lineHeight: 1.4,
                color: colors.muted,
                lineClamp: 4,
              }}
            >
              {summary}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 22 }}>
            <div style={{ width: 28, height: 4, background: project.tint }} />
            <div style={{ fontWeight: 500 }}>{site.name}</div>
          </div>
        </div>

        <ProjectPanel
          project={project}
          media={media}
          width={PANEL_WIDTH}
          height={size.height}
          mediaWidth={PANEL_WIDTH * 0.84}
        />
      </div>
    ),
    { ...size, fonts },
  );
}
