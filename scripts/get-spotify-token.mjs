/**
 * Script to obtain a Spotify refresh token. Refresh tokens expire 6 months
 * after authorization, so rerun this to renew one.
 *
 * Usage:
 *   node --env-file=.env.local scripts/get-spotify-token.mjs
 *
 * Requires SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in .env.local, and
 * http://127.0.0.1:8888/callback registered as a redirect URI on the Spotify app.
 *
 * Steps:
 *   1. Opens the Spotify authorization URL in your browser.
 *   2. You log in and grant access.
 *   3. Spotify redirects to http://127.0.0.1:8888/callback with an auth code.
 *   4. This script exchanges the code for tokens and prints the refresh token.
 *   5. Save the refresh token as SPOTIFY_REFRESH_TOKEN in .env.local and in
 *      the production environment variables, then redeploy.
 */

import http from 'node:http';
import { execFile } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { URL, URLSearchParams } from 'node:url';

// ── Configuration ──────────────────────────────────────────────────────
// Credentials must be in .env.local. Never commit them.
const CLIENT_ID = process.env.SPOTIFY_CLIENT_ID?.trim();
const CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET?.trim();

if (!CLIENT_ID || !CLIENT_SECRET) {
  console.error('\n❌  Missing SPOTIFY_CLIENT_ID or SPOTIFY_CLIENT_SECRET.');
  console.error('   Add them to .env.local and run: node --env-file=.env.local scripts/get-spotify-token.mjs\n');
  process.exit(1);
}
const REDIRECT_URI = 'http://127.0.0.1:8888/callback';
const SCOPES = [
  'user-read-currently-playing',
  'user-read-recently-played',
  'user-top-read',
].join(' ');

// ── Build the authorization URL ────────────────────────────────────────
const authUrl = new URL('https://accounts.spotify.com/authorize');
authUrl.searchParams.set('client_id', CLIENT_ID);
authUrl.searchParams.set('response_type', 'code');
authUrl.searchParams.set('redirect_uri', REDIRECT_URI);
authUrl.searchParams.set('scope', SCOPES);
const state = randomBytes(16).toString('hex');
authUrl.searchParams.set('state', state);

console.log('\n🎵  Spotify Refresh Token Helper\n');
console.log('Opening your browser to authorize the app...\n');
console.log('If it does not open automatically, visit:\n');
console.log(authUrl.toString());
console.log('');

// Open the URL in the default browser. Non-fatal if this fails.
const opener = { darwin: 'open', linux: 'xdg-open' }[process.platform];
if (opener) execFile(opener, [authUrl.toString()], () => {});

// ── Start a tiny HTTP server to catch the redirect ─────────────────────
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname !== '/callback') {
    res.writeHead(404);
    res.end('Not found');
    return;
  }

  const code = url.searchParams.get('code');
  const error = url.searchParams.get('error');

  if (error || !code || url.searchParams.get('state') !== state) {
    const reason = error || (!code ? 'No code received' : 'State mismatch');
    console.error(`Authorization failed: ${reason}`);
    res.writeHead(400, { 'Content-Type': 'text/plain' });
    res.end(`Authorization failed: ${reason}`, () => process.exit(1));
    return;
  }

  // Exchange the authorization code for tokens
  try {
    const basic = Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString('base64');

    const tokenRes = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${basic}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code,
        redirect_uri: REDIRECT_URI,
      }).toString(),
    });

    const tokenData = await tokenRes.json();

    if (!tokenRes.ok) {
      throw new Error(JSON.stringify(tokenData));
    }

    if (!tokenData.refresh_token) {
      throw new Error('Spotify did not return a refresh token');
    }

    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(
      '<h1>Success! ✅</h1><p>You can close this tab and return to the terminal.</p>'
    );

    console.log('✅  Authorization successful!\n');
    console.log('Your refresh token:\n');
    console.log(tokenData.refresh_token);
    console.log('\nSave this value as SPOTIFY_REFRESH_TOKEN in .env.local and in your');
    console.log('production environment variables, then redeploy.');
    console.log('It expires 6 months after this authorization.\n');
  } catch (err) {
    process.exitCode = 1;
    res.writeHead(500, { 'Content-Type': 'text/plain' });
    res.end('Token exchange failed: ' + err.message);
    console.error('Token exchange failed:', err);
  }

  server.close();
});

server.listen(8888, '127.0.0.1', () => {
  console.log('Waiting for Spotify callback on http://127.0.0.1:8888/callback ...\n');
});

