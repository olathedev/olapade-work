// Copies the 3:2 country flag SVGs from country-flag-icons (MIT) into
// public/flags/, so the header clock can show any visitor's flag without a
// third-party request. Run after upgrading the package: npm run flags
import { copyFileSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const pkg = dirname(require.resolve("country-flag-icons/package.json"));
const out = join(process.cwd(), "public", "flags");
mkdirSync(out, { recursive: true });

const files = readdirSync(join(pkg, "3x2")).filter((f) => f.endsWith(".svg"));
for (const file of files) copyFileSync(join(pkg, "3x2", file), join(out, file));
copyFileSync(join(pkg, "LICENSE"), join(out, "LICENSE.txt"));
console.log(`Copied ${files.length} flags to public/flags/`);
