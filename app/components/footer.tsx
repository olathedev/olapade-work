import { cacheLife } from "next/cache";
import { site } from "../site";
import { BackToTop } from "./back-to-top";
import { CopyButton } from "./copy-button";
import { Flow } from "./flow";
import { GitHubIcon, XLogo } from "./icons";

// The year only changes once a year, so it's read once and cached.
async function currentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

const social = [
  { name: `X (@${site.x})`, url: `https://x.com/${site.x}`, Icon: XLogo, size: "size-[17px]" },
  { name: `GitHub (${site.github})`, url: `https://github.com/${site.github}`, Icon: GitHubIcon, size: "size-[19px]" },
];

export async function Footer() {
  const year = await currentYear();

  return (
    <footer className="pt-10">
      {/* Same column as the pages; the colour band below runs the full width. */}
      <div className="page-wrap mx-auto w-full max-w-[63rem]">
        <div className="flex flex-wrap items-start justify-between gap-x-10 gap-y-6">
          <div className="max-w-[24rem]">
            <p className="font-semibold tracking-tight">Got something worth building?</p>
            <p className="mt-1.5 text-[13px] leading-6 text-muted">
              I’m always up for a good problem. Write to me at{" "}
              <a href={`mailto:${site.email}`} className="link text-foreground">
                {site.email}
              </a>
              <CopyButton value={site.email} label="Copy email address" />
            </p>
          </div>

          <ul className="-mx-2.5 flex items-center gap-1">
            {social.map(({ name, url, Icon, size }) => (
              <li key={url}>
                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                  title={name}
                  className="grid size-9 place-items-center rounded-full text-muted transition duration-300 hover:-translate-y-0.5 hover:bg-surface hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <Icon className={size} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 flex items-center justify-between gap-4 text-[12px] text-muted">
          <p>
            © {year} {site.fullName} · {site.location}
          </p>
          <BackToTop />
        </div>
      </div>

      <Flow className="mt-8 h-[clamp(200px,24vw,360px)] w-full" />
    </footer>
  );
}
