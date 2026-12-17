// One-time helper: log in to Spotify and save a refresh token to .env.local.
// Usage: node --env-file=.env.local scripts/spotify-token.mjs
// Needs SPOTIFY_CLIENT_ID / SPOTIFY_CLIENT_SECRET, and the redirect URI below
// registered in the Spotify app's settings.

import { createServer } from "node:http";
import { appendFileSync, readFileSync } from "node:fs";
import { randomBytes } from "node:crypto";
import { execFile } from "node:child_process";

const ENV_FILE = ".env.local";
const REDIRECT_URI = "http://127.0.0.1:8888/callback";
const SCOPES = "user-read-currently-playing user-read-recently-played";

const { SPOTIFY_CLIENT_ID: id, SPOTIFY_CLIENT_SECRET: secret } = process.env;
if (!id || !secret) {
  console.error("SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET must be set.");
  process.exit(1);
}

const state = randomBytes(16).toString("hex");
const authUrl =
  "https://accounts.spotify.com/authorize?" +
  new URLSearchParams({
    response_type: "code",
    client_id: id,
    scope: SCOPES,
    redirect_uri: REDIRECT_URI,
    state,
  });

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", REDIRECT_URI);
  if (url.pathname !== "/callback") return res.writeHead(404).end();

  const fail = (msg) => {
    res.writeHead(400, { "content-type": "text/plain" }).end(msg);
    console.error(msg);
    server.close();
    process.exitCode = 1;
  };

  if (url.searchParams.get("state") !== state) return fail("State mismatch.");
  const code = url.searchParams.get("code");
  if (!code) return fail(`Spotify said: ${url.searchParams.get("error")}`);

  const tokenRes = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`,
      "content-type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: REDIRECT_URI,
    }),
  });
  const data = await tokenRes.json();
  if (!data.refresh_token) return fail(`Token exchange failed: ${JSON.stringify(data)}`);

  const env = readFileSync(ENV_FILE, "utf8");
  if (/^SPOTIFY_REFRESH_TOKEN=/m.test(env)) {
    return fail("SPOTIFY_REFRESH_TOKEN is already in .env.local; remove it first to replace it.");
  }
  const sep = env.endsWith("\n") || env === "" ? "" : "\n";
  appendFileSync(ENV_FILE, `${sep}SPOTIFY_REFRESH_TOKEN=${data.refresh_token}\n`);

  res
    .writeHead(200, { "content-type": "text/plain" })
    .end("Done. You can close this tab.");
  console.log("Saved SPOTIFY_REFRESH_TOKEN to .env.local.");
  server.close();
});

server.listen(8888, "127.0.0.1", () => {
  console.log("Opening Spotify login...\nIf no browser opens, visit:\n" + authUrl);
  execFile("open", [authUrl]);
});
