// One-time setup for the "now playing" line: gets a Spotify refresh token.
//
// 1. Create an app at https://developer.spotify.com/dashboard (the account
//    that owns it needs Spotify Premium). Tick "Web API" and add this
//    redirect URI exactly: http://127.0.0.1:8888/callback
// 2. Put SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET from the app in .env.local
// 3. Run: npm run spotify:auth   and approve access in the browser.
//    It saves SPOTIFY_REFRESH_TOKEN into .env.local for you.

import { execFile } from "node:child_process";
import { randomBytes } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";

const ENV_FILE = ".env.local";

/** Sets KEY=value in .env.local, replacing an existing line for KEY. */
function saveEnv(key, value) {
  const lines = existsSync(ENV_FILE) ? readFileSync(ENV_FILE, "utf8").split("\n") : [];
  const line = `${key}=${value}`;
  const index = lines.findIndex((l) => l.startsWith(`${key}=`));
  if (index >= 0) lines[index] = line;
  else {
    if (lines.length && lines.at(-1) === "") lines.pop();
    lines.push(line, "");
  }
  writeFileSync(ENV_FILE, lines.join("\n"));
}

try {
  process.loadEnvFile(ENV_FILE);
} catch {
  // No .env.local yet: fall through to the check below.
}

const id = process.env.SPOTIFY_CLIENT_ID;
const secret = process.env.SPOTIFY_CLIENT_SECRET;
if (!id || !secret) {
  console.error("Add SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET to .env.local first.");
  process.exit(1);
}

const PORT = 8888;
const REDIRECT_URI = `http://127.0.0.1:${PORT}/callback`;
const state = randomBytes(16).toString("hex");
const authUrl =
  "https://accounts.spotify.com/authorize?" +
  new URLSearchParams({
    response_type: "code",
    client_id: id,
    scope: "user-read-currently-playing",
    redirect_uri: REDIRECT_URI,
    state,
  });

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", REDIRECT_URI);
  if (url.pathname !== "/callback") {
    res.writeHead(404).end();
    return;
  }
  const reply = (status, text) =>
    res.writeHead(status, { "Content-Type": "text/plain; charset=utf-8" }).end(text);

  if (url.searchParams.get("state") !== state) {
    reply(400, "State mismatch. Run the script again.");
    return;
  }
  const error = url.searchParams.get("error");
  if (error) {
    reply(400, `Spotify said: ${error}`);
    return finish(1);
  }

  const tokenRes = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code: url.searchParams.get("code") ?? "",
      redirect_uri: REDIRECT_URI,
    }),
  });
  const data = await tokenRes.json();
  if (!tokenRes.ok || !data.refresh_token) {
    reply(500, "Getting the token failed. See the terminal.");
    console.error(data);
    return finish(1);
  }

  saveEnv("SPOTIFY_REFRESH_TOKEN", data.refresh_token);
  reply(200, "Done. You can close this tab and go back to the terminal.");
  console.log(
    `Saved SPOTIFY_REFRESH_TOKEN to ${ENV_FILE}. Restart \`npm run dev\` to pick it up,\n` +
      "and add it to your host's environment variables when you deploy.",
  );
  finish(0);
});

function finish(code) {
  process.exitCode = code;
  server.close();
  server.closeAllConnections();
}

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Approve access in the browser. If it doesn't open, visit:\n\n${authUrl}\n`);
  const opener =
    process.platform === "darwin" ? "open" : process.platform === "win32" ? "explorer" : "xdg-open";
  execFile(opener, [authUrl], () => {});
});
