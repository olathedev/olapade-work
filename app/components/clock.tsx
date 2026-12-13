"use client";

import Image from "next/image";
import { Fragment, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { listedZones, zoneCountries } from "../lib/zone-countries";
import { CheckIcon, ChevronDownIcon, GlobeIcon } from "./icons";

/* ---------- Ticking ---------- */

function subscribeTick(onTick: () => void) {
  let timer = 0;
  const schedule = () => {
    // Fire right after each second boundary so the display never lags.
    timer = window.setTimeout(() => {
      onTick();
      schedule();
    }, 1000 - (Date.now() % 1000));
  };
  schedule();
  return () => window.clearTimeout(timer);
}
const currentSecond = () => Math.floor(Date.now() / 1000);
// The page is prerendered, so the server shows a placeholder and the
// browser fills in the real time, zone and flag when it hydrates.
const onServer = () => null;

/* ---------- The visitor's zone, and the zone they picked ---------- */

const noop = () => () => {};
const browserZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;

const KEY = "clock-zone";
const listeners = new Set<() => void>();
function subscribeChoice(onChange: () => void) {
  const onStorage = (e: StorageEvent) => e.key === KEY && onChange();
  listeners.add(onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
}
function readChoice() {
  try {
    const zone = localStorage.getItem(KEY);
    return zone && isValidZone(zone) ? zone : null;
  } catch {
    return null;
  }
}
/** Saves a zone, or null to follow the visitor's own zone again. */
function saveChoice(zone: string | null) {
  try {
    if (zone) localStorage.setItem(KEY, zone);
    else localStorage.removeItem(KEY);
  } catch {}
  listeners.forEach((listener) => listener());
}

/* ---------- Formatting ---------- */

const formats = new Map<string, Intl.DateTimeFormat>();
function format(zone: string, seconds: boolean) {
  const key = `${zone}|${seconds}`;
  let f = formats.get(key);
  if (!f) {
    f = new Intl.DateTimeFormat("en-GB", {
      timeZone: zone,
      hour: "2-digit",
      minute: "2-digit",
      second: seconds ? "2-digit" : undefined,
      hourCycle: "h23",
    });
    formats.set(key, f);
  }
  return f;
}
const weekdays = new Map<string, Intl.DateTimeFormat>();
/** Short weekday in a zone, e.g. "Sun". */
function weekday(zone: string, at: number) {
  let f = weekdays.get(zone);
  if (!f) {
    f = new Intl.DateTimeFormat("en-GB", { timeZone: zone, weekday: "short" });
    weekdays.set(zone, f);
  }
  return f.format(at);
}
function isValidZone(zone: string) {
  try {
    format(zone, false);
    return true;
  } catch {
    return false;
  }
}
/** Minutes ahead of UTC right now, for sorting west to east. */
function offsetMinutes(zone: string, at: number) {
  const name = new Intl.DateTimeFormat("en-US", { timeZone: zone, timeZoneName: "longOffset" })
    .formatToParts(at)
    .find((part) => part.type === "timeZoneName")?.value;
  const match = name?.match(/GMT([+-])(\d{2}):(\d{2})/);
  if (!match) return 0;
  return (match[1] === "-" ? -1 : 1) * (Number(match[2]) * 60 + Number(match[3]));
}
const cityOf = (zone: string) => zone.split("/").pop()!.replaceAll("_", " ");

let regions: Intl.DisplayNames | undefined;
function countryName(zone: string) {
  const code = zoneCountries[zone];
  if (!code) return "";
  regions ??= new Intl.DisplayNames(["en"], { type: "region" });
  return regions.of(code) ?? code;
}

/* ---------- Zones to switch to ---------- */

/** Shown before any search; the names people look for, not always the zone's. */
const CITIES = [
  { zone: "America/Los_Angeles", city: "San Francisco" },
  { zone: "America/New_York", city: "New York" },
  { zone: "America/Toronto", city: "Toronto" },
  { zone: "America/Sao_Paulo", city: "São Paulo" },
  { zone: "Europe/London", city: "London" },
  { zone: "Europe/Berlin", city: "Berlin" },
  { zone: "Africa/Nairobi", city: "Nairobi" },
  { zone: "Asia/Dubai", city: "Dubai" },
  { zone: "Asia/Kolkata", city: "Mumbai" },
  { zone: "Asia/Singapore", city: "Singapore" },
  { zone: "Asia/Tokyo", city: "Tokyo" },
  { zone: "Australia/Sydney", city: "Sydney" },
];
const cityName = (zone: string) => CITIES.find((c) => c.zone === zone)?.city ?? cityOf(zone);

type Option = {
  id: string;
  group: string;
  zone: string;
  label: string;
  note?: string;
  /** What gets saved: a zone, or null for "follow my own zone". */
  value: string | null;
};

function Flag({ zone }: { zone: string | null }) {
  if (!zone) return <span className="h-[11px] w-4 shrink-0 rounded-[2px] bg-surface" />;
  const country = zoneCountries[zone];
  if (!country) return <GlobeIcon className="size-4 shrink-0" />;
  return (
    <Image
      src={`/flags/${country}.svg`}
      alt=""
      width={16}
      height={11}
      unoptimized
      className="h-[11px] w-4 shrink-0 rounded-[2px] object-cover shadow-[0_0_0_0.5px_rgb(0_0_0/0.18)] dark:shadow-[0_0_0_0.5px_rgb(255_255_255/0.22)]"
    />
  );
}

/**
 * The header clock. It shows the visitor's own time and flag; clicking it
 * opens a searchable list, styled like the search menu, to switch to the
 * owner's time or anywhere else. The choice is saved in the browser.
 */
export function Clock({ ownerZone, ownerName }: { ownerZone: string; ownerName: string }) {
  const second = useSyncExternalStore(subscribeTick, currentSecond, onServer);
  const visitorZone = useSyncExternalStore(noop, browserZone, onServer);
  const choice = useSyncExternalStore(subscribeChoice, readChoice, onServer);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);

  const zone = choice ?? visitorZone;
  const city = zone ? cityName(zone) : null;
  const now = (second ?? 0) * 1000;

  // Only built while the list is open; it ticks along with the clock.
  const options: Option[] = [];
  if (open) {
    const q = query.trim().toLowerCase();
    const pinned: Option[] = [
      ...(visitorZone
        ? [{ id: "auto", group: "Time zone", zone: visitorZone, label: cityName(visitorZone), note: "Your time", value: null }]
        : []),
      { id: "owner", group: "Time zone", zone: ownerZone, label: cityName(ownerZone), note: `${ownerName}’s time`, value: ownerZone },
    ];
    if (!q) {
      options.push(
        ...pinned,
        ...[...CITIES]
          .sort((a, b) => offsetMinutes(a.zone, now) - offsetMinutes(b.zone, now))
          .map((c) => ({ id: c.zone, group: "Cities", zone: c.zone, label: c.city, value: c.zone })),
      );
    } else {
      const matches = (o: { label: string; zone: string; note?: string }) =>
        [o.label, o.zone.replaceAll("_", " "), o.note, countryName(o.zone), zoneCountries[o.zone]]
          .join(" ")
          .toLowerCase()
          .includes(q);
      const seen = new Set<string>();
      for (const o of pinned) {
        if (!matches(o)) continue;
        options.push(o);
        if (o.value) seen.add(o.value); // the owner's zone needn't show twice
      }
      for (const z of [...CITIES.map((c) => c.zone), ...listedZones, "Etc/UTC"]) {
        if (seen.has(z) || options.length >= 60) continue;
        seen.add(z);
        const candidate = { label: z === "Etc/UTC" ? "UTC" : cityName(z), zone: z, note: countryName(z) };
        if (matches(candidate)) options.push({ id: z, group: "All time zones", value: z, ...candidate });
      }
    }
  }

  const isChecked = (o: Option) => (o.value === null ? choice === null : choice === o.value);
  const active = Math.min(cursor, options.length - 1);

  function show() {
    setQuery("");
    // Start on the zone that's showing: the owner's row when it's picked.
    setCursor(choice === ownerZone ? 1 : 0);
    setOpen(true);
    dialog.current?.showModal();
  }
  function close() {
    dialog.current?.close();
  }
  function pick(option?: Option) {
    if (!option) return;
    saveChoice(option.value);
    close();
  }
  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (!options.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((active + 1) % options.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((active - 1 + options.length) % options.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      pick(options[active]);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        aria-label={city ? `Time in ${city}. Change time zone` : "Change time zone"}
        title={city ? `${city} time` : undefined}
        className="flex items-center gap-1.5 rounded-sm text-[13px] text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <Flag zone={second === null ? null : zone} />
        <span className="tabular-nums">
          <span className="opacity-70">
            {second === null || !zone ? "---" : weekday(zone, now)}
          </span>{" "}
          {second === null || !zone ? "--:--:--" : format(zone, true).format(now)}
        </span>
        <ChevronDownIcon className="size-3 opacity-60" />
      </button>

      {/* Same native modal as the search menu: traps focus, Escape closes, focus returns. */}
      <dialog
        ref={dialog}
        aria-label="Time zone"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) close(); // click on the backdrop
        }}
        className="m-auto mt-[12vh] max-h-[76dvh] w-[calc(100%-2rem)] max-w-md flex-col overflow-hidden rounded-xl border border-border bg-background p-0 text-foreground shadow-2xl transition duration-150 ease-out backdrop:bg-black/20 backdrop:backdrop-blur-[2px] starting:open:-translate-y-1 starting:open:opacity-0 open:flex dark:backdrop:bg-black/60"
      >
        <input
          role="combobox"
          aria-expanded
          aria-controls="zone-list"
          aria-activedescendant={options[active] ? `zone-${options[active].id}` : undefined}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setCursor(0);
          }}
          onKeyDown={onKeyDown}
          placeholder="Search cities, countries, time zones…"
          className="w-full shrink-0 border-b border-border bg-transparent px-4 py-3 text-sm outline-none placeholder:text-muted"
        />

        <ul id="zone-list" role="listbox" className="min-h-0 flex-1 overflow-y-auto p-1.5">
          {open && options.length === 0 && (
            <li role="presentation" className="px-3 py-8 text-center text-[13px] text-muted">
              No time zones for “{query.trim()}”
            </li>
          )}
          {options.map((o, i) => (
            <Fragment key={o.id}>
              {(i === 0 || options[i - 1].group !== o.group) && (
                <li
                  role="presentation"
                  className="px-3 pt-2.5 pb-1 text-[11px] uppercase tracking-[0.15em] text-muted"
                >
                  {o.group}
                </li>
              )}
              <li
                id={`zone-${o.id}`}
                role="option"
                aria-selected={i === active}
                aria-checked={isChecked(o)}
                onMouseMove={() => setCursor(i)}
                onClick={() => pick(o)}
                className={`flex cursor-default items-center gap-3 rounded-lg px-3 py-2 text-[13px] ${
                  i === active ? "bg-black/5 dark:bg-white/10" : ""
                }`}
              >
                <Flag zone={o.zone} />
                <span className="min-w-0 flex-1 truncate">
                  {o.label}
                  {o.note && <span className="text-muted"> · {o.note}</span>}
                </span>
                <span className="text-muted tabular-nums">
                  {/* The day too, where it isn't the same day as the clock shows. */}
                  {zone && weekday(o.zone, now) !== weekday(zone, now) && (
                    <span className="opacity-70">{weekday(o.zone, now)} </span>
                  )}
                  {format(o.zone, false).format(now)}
                </span>
                <CheckIcon className={`size-3.5 shrink-0 ${isChecked(o) ? "" : "invisible"}`} />
              </li>
            </Fragment>
          ))}
        </ul>

        <div className="flex shrink-0 gap-4 border-t border-border px-4 py-2 text-[11px] text-muted max-sm:hidden">
          <span>↑↓ move</span>
          <span>↵ select</span>
          <span>esc close</span>
          <span className="ml-auto">Type to search every time zone</span>
        </div>
      </dialog>
    </>
  );
}
