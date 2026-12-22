import Link from "next/link";
import { CopyButton } from "./components/copy-button";
import { ArrowRightIcon, GitHubIcon, GridIcon, TextIcon } from "./components/icons";
import { LogoFan } from "./components/logo-tile";
import { brandaleTile, dlaExpressTile, marks } from "./components/marks";
import { NowPlaying } from "./components/now-playing";
import { PlatformGrid } from "./components/platform-card";
import { WorkGrid } from "./components/work-grid";
import { selectedProjects } from "./lib/projects";
import { platforms } from "./lib/writing";
import { site } from "./site";

/** A highlighted phrase inside the muted intro text. */
function Em({ children }: { children: React.ReactNode }) {
  return <strong className="font-medium text-foreground">{children}</strong>;
}

/** Logo plus name, kept on one line. Links out when there's a url. */
function Venture({ name, url, mark }: { name: string; url: string; mark: React.ReactNode }) {
  return (
    <span className="group whitespace-nowrap">
      {mark}
      {url ? (
        <a href={url} target="_blank" rel="noreferrer" className="link">
          {name}
        </a>
      ) : (
        <Em>{name}</Em>
      )}
    </span>
  );
}

// Tells search engines who this site is about, including the other spellings
// of the name people search for.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.fullName,
      givenName: "Michael",
      additionalName: "Olapade",
      familyName: "Ojedeji",
      alternateName: [site.name, ...site.alternateNames],
      jobTitle: site.role,
      url: site.url,
      email: `mailto:${site.email}`,
      address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
      sameAs: [`https://github.com/${site.github}`, `https://x.com/${site.x}`],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.fullName,
      alternateName: site.name,
      url: site.url,
      publisher: { "@id": `${site.url}/#person` },
    },
  ],
};

export default function Home() {
  return (
    <main className="page-wrap pt-6 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      {/* The intro keeps a readable line length; the work grid below uses
          the full width of the page. */}
      <div className="max-w-[35rem]">
        <h1 className="text-lg font-semibold tracking-tight">{site.fullName}</h1>
        <p className="mt-1 text-[13px] text-muted">
          {site.role} <span aria-hidden>·</span> {site.location}
        </p>
        <p className="mt-0.5 flex items-center text-[13px] text-muted">
          <a
            href={`mailto:${site.email}`}
            className="transition-colors hover:text-foreground"
          >
            {site.email}
          </a>
          <CopyButton value={site.email} label="Copy email address" />
        </p>

        <div className="mt-6 space-y-5 leading-7 text-muted">
          <p>
            I work across the whole problem: what should exist, how it should
            work, and how it should feel. Code is the tool;{" "}
            <Em>the product is the point</Em>.
          </p>
          <p>
            My philosophy is simple: <Em>taste</Em> and <Em>agency</Em>. Taste
            tells me what’s worth building. Agency makes sure it gets built.
          </p>
          <p>
            Lately that has meant{" "}
            <Venture
              {...site.lately.partystack}
              mark={<marks.partystack />}
            />
            ,{" "}
            <Venture
              {...site.lately.aleBrands}
              mark={
                <LogoFan
                  tiles={[brandaleTile, dlaExpressTile]}
                />
              }
            />
            , and{" "}
            <Venture
              {...site.lately.rooli}
              mark={<marks.rooli />}
            />
            .
          </p>
          <p>
            You can reach me at{" "}
            <a
              href={`https://x.com/${site.x}`}
              target="_blank"
              rel="noreferrer"
              className="link"
            >
              @{site.x}
            </a>
            , by email at{" "}
            <a href={`mailto:${site.email}`} className="link">
              {site.email}
            </a>
            <CopyButton value={site.email} label="Copy email address" />, or see
            my code on{" "}
            <span className="whitespace-nowrap">
              <GitHubIcon className="mr-1 inline size-4 align-[-0.15em] text-foreground" />
              <a
                href={`https://github.com/${site.github}`}
                target="_blank"
                rel="noreferrer"
                className="link"
              >
                GitHub
              </a>
              .
            </span>
          </p>
        </div>

        <NowPlaying />
      </div>

      <section id="work" aria-labelledby="work-heading" className="mt-16 scroll-mt-6">
        <h2
          id="work-heading"
          className="flex items-center gap-2.5 font-semibold tracking-tight"
        >
          <GridIcon className="size-4 text-muted" />
          Selected work
        </h2>
        <div className="mt-5">
          <WorkGrid projects={selectedProjects} />
        </div>
        <Link
          href="/work"
          className="group mt-10 inline-flex items-center gap-1.5 text-[14px] font-medium underline decoration-underline decoration-1 underline-offset-4 transition-colors hover:decoration-foreground"
        >
          All work
          <ArrowRightIcon className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>
      </section>

      <section id="writing" aria-labelledby="writing-heading" className="mt-20 scroll-mt-6">
        <h2
          id="writing-heading"
          className="flex items-center gap-2.5 font-semibold tracking-tight"
        >
          <TextIcon className="size-4 text-muted" />
          Writing
        </h2>
        <div className="mt-5">
          <PlatformGrid platforms={platforms} />
        </div>
      </section>
    </main>
  );
}
