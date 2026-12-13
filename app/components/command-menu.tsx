"use client";

import { useRouter } from "next/navigation";
import { Fragment, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { site } from "../site";
import { projects } from "../lib/projects";
import { platforms } from "../lib/writing";
import { toggleTheme } from "./theme-toggle";

type Command = {
  id: string;
  group: string;
  label: string;
  hint?: string;
  keywords?: string;
  run: () => void;
};

const capitalize = (s: string) => s[0].toUpperCase() + s.slice(1);

export function CommandMenu({ triggerClassName }: { triggerClassName?: string }) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);

  function open() {
    setQuery("");
    setCursor(0);
    dialog.current?.showModal();
  }

  function close() {
    dialog.current?.close();
  }

  // ⌘K / Ctrl+K toggles the menu from anywhere.
  useEffect(() => {
    function onKey(e: globalThis.KeyboardEvent) {
      if (!(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== "k") return;
      e.preventDefault();
      const d = dialog.current;
      if (!d) return;
      if (d.open) {
        d.close();
      } else {
        setQuery("");
        setCursor(0);
        d.showModal();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (href: string) => () => router.push(href);
  const commands: Command[] = [
    ...site.nav.map((item) => ({
      id: item.href,
      group: "Pages",
      label: capitalize(item.label),
      hint: item.href,
      keywords: item.keywords,
      run: go(item.href),
    })),
    ...projects.map((project) => ({
      id: `work-${project.id}`,
      group: "Work",
      label: project.name,
      hint: project.org ?? String(project.year),
      keywords: `${project.description} ${project.url}`,
      run: go(`/work/${project.id}`),
    })),
    ...platforms
      .filter((platform) => platform.url !== "")
      .map((platform) => ({
        id: `writing-${platform.id}`,
        group: "Links",
        label: platform.name,
        hint: platform.kind,
        keywords: "writing blog posts articles newsletter",
        run: () => window.open(platform.url, "_blank", "noreferrer"),
      })),
    {
      id: "x",
      group: "Links",
      label: "X",
      hint: `@${site.x}`,
      keywords: "twitter social",
      run: () => window.open(`https://x.com/${site.x}`, "_blank", "noreferrer"),
    },
    {
      id: "github",
      group: "Links",
      label: "GitHub",
      hint: site.github,
      keywords: "code repos",
      run: () => window.open(`https://github.com/${site.github}`, "_blank", "noreferrer"),
    },
    {
      id: "email",
      group: "Links",
      label: "Copy email",
      hint: site.email,
      keywords: "contact mail",
      run: () => void navigator.clipboard?.writeText(site.email),
    },
    {
      id: "theme",
      group: "Settings",
      label: "Toggle theme",
      keywords: "dark light mode appearance",
      run: toggleTheme,
    },
  ];

  const q = query.trim().toLowerCase();
  const results = q
    ? commands.filter((c) =>
        [c.label, c.hint, c.keywords, c.group].join(" ").toLowerCase().includes(q),
      )
    : commands;
  const active = Math.min(cursor, results.length - 1);

  function run(command?: Command) {
    if (!command) return;
    close();
    command.run();
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (!results.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((active + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((active - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[active]);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        title="Search (⌘K)"
        aria-keyshortcuts="Meta+K Control+K"
        className={triggerClassName}
      >
        /search
      </button>

      {/* Native modal dialog: traps focus, closes on Escape, restores focus on close. */}
      <dialog
        ref={dialog}
        aria-label="Search"
        onClick={(e) => {
          if (e.target === e.currentTarget) close(); // click on the backdrop
        }}
        className="m-auto mt-[12vh] max-h-[76dvh] w-[calc(100%-2rem)] max-w-md flex-col overflow-hidden rounded-xl border border-border bg-background p-0 text-foreground shadow-2xl transition duration-150 ease-out backdrop:bg-black/20 backdrop:backdrop-blur-[2px] starting:open:-translate-y-1 starting:open:opacity-0 open:flex dark:backdrop:bg-black/60"
      >
        <input
          role="combobox"
          aria-expanded
          aria-controls="command-list"
          aria-activedescendant={results[active] ? `command-${results[active].id}` : undefined}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setCursor(0);
          }}
          onKeyDown={onKeyDown}
          placeholder="Search pages, links, settings…"
          className="w-full shrink-0 border-b border-border bg-transparent px-4 py-3 text-sm outline-none placeholder:text-muted"
        />

        <ul id="command-list" role="listbox" className="min-h-0 flex-1 overflow-y-auto p-1.5">
          {results.length === 0 && (
            <li role="presentation" className="px-3 py-8 text-center text-[13px] text-muted">
              No results for “{query.trim()}”
            </li>
          )}
          {results.map((c, i) => (
            <Fragment key={c.id}>
              {(i === 0 || results[i - 1].group !== c.group) && (
                <li
                  role="presentation"
                  className="px-3 pt-2.5 pb-1 text-[11px] uppercase tracking-[0.15em] text-muted"
                >
                  {c.group}
                </li>
              )}
              <li
                id={`command-${c.id}`}
                role="option"
                aria-selected={i === active}
                onMouseMove={() => setCursor(i)}
                onClick={() => run(c)}
                className={`flex cursor-default items-center justify-between gap-4 rounded-lg px-3 py-2 text-[13px] ${
                  i === active ? "bg-black/5 dark:bg-white/10" : ""
                }`}
              >
                <span>{c.label}</span>
                {c.hint && <span className="truncate text-muted">{c.hint}</span>}
              </li>
            </Fragment>
          ))}
        </ul>

        <div className="flex shrink-0 gap-4 border-t border-border px-4 py-2 text-[11px] text-muted max-sm:hidden">
          <span>↑↓ move</span>
          <span>↵ open</span>
          <span>esc close</span>
        </div>
      </dialog>
    </>
  );
}
