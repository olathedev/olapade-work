import { site } from "../site";
import { Clock } from "./clock";
import { CommandMenu } from "./command-menu";
import { NavLink } from "./nav-link";
import { ThemeToggle } from "./theme-toggle";

const navItem =
  "rounded-sm text-xs uppercase tracking-[0.2em] max-[359px]:tracking-[0.1em] text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

export function Header() {
  return (
    <header className="page-wrap flex items-center gap-3 py-4 sm:gap-5">
      {/* Phones are too narrow for the clock and four links, so it hides there. */}
      <div className="mr-auto max-sm:hidden">
        <Clock ownerZone={site.timeZone} ownerName={site.name} />
      </div>
      <nav className="flex items-center gap-3 max-[359px]:gap-2 max-sm:mr-auto sm:gap-5">
        {site.nav.map((item) => (
          <NavLink key={item.href} href={item.href} className={navItem}>
            /{item.label}
          </NavLink>
        ))}
        <CommandMenu triggerClassName={navItem} />
      </nav>
      <ThemeToggle />
    </header>
  );
}
