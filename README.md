This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Spotify music section

The music page and the homepage music card read from `/api/spotify`. They need
three server-side environment variables:

- `SPOTIFY_CLIENT_ID`
- `SPOTIFY_CLIENT_SECRET`
- `SPOTIFY_REFRESH_TOKEN`

1. Create or open an app in the [Spotify Developer Dashboard](https://developer.spotify.com/dashboard).
   The app owner needs Spotify Premium. Add `http://127.0.0.1:8888/callback` as a redirect URI.
2. Put the app's Client ID and Client Secret in `.env.local` as `SPOTIFY_CLIENT_ID`
   and `SPOTIFY_CLIENT_SECRET`.
3. Run `node --env-file=.env.local scripts/get-spotify-token.mjs`, approve access,
   and save the printed value as `SPOTIFY_REFRESH_TOKEN`.
4. Add all three variables to the Vercel project's Production environment and redeploy.

Spotify refresh tokens expire 6 months after authorization. To renew, rerun step 3,
replace `SPOTIFY_REFRESH_TOKEN` in Vercel, and redeploy. Missing variables and
Spotify errors are written to the server logs.
