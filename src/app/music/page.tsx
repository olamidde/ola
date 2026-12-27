import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { MusicSection } from "@/components/spotify/MusicUi";
import { NowPlaying } from "@/components/spotify/NowPlaying";
import { TopTracks } from "@/components/spotify/TopTracks";
import { TopArtists } from "@/components/spotify/TopArtists";
import { SpotifyProfile } from "@/components/spotify/SpotifyProfile";
import { ONE_PAGER_ENABLED } from "@/lib/flags";

export const metadata = {
  title: "music | ola ogunsanya",
  description: "my musical interests and creations",
};

export default function MusicPage() {
  return (
    <div data-one-pager className="relative min-h-screen">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 45% at 50% 0%, color-mix(in oklch, var(--primary) 12%, transparent), transparent 70%)",
        }}
      />

      <div className="reveal mx-auto w-full max-w-2xl px-6 py-16 sm:py-24">
        <header>
          {ONE_PAGER_ENABLED && (
            <div className="mb-10 flex items-center justify-between">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden />
                ola ogunsanya
              </Link>
              <ThemeToggle />
            </div>
          )}
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">music</h1>
          <p className="text-sm text-muted-foreground sm:text-base">
            sharing my musical journey and inspirations
          </p>
        </header>

        <MusicSection
          id="currently-listening"
          title="currently listening"
          description="see what i'm playing right now on spotify"
        >
          <NowPlaying />
        </MusicSection>

        <MusicSection id="top-tracks" title="top tracks" description="my most played songs on spotify">
          <TopTracks />
        </MusicSection>

        <MusicSection id="top-artists" title="top artists" description="artists i listen to the most">
          <TopArtists />
        </MusicSection>

        <MusicSection
          id="spotify-profile"
          title="my spotify profile"
          description="check out my profile and listening history"
        >
          <SpotifyProfile />
        </MusicSection>

        <MusicSection id="my-creations" title="my creations" description="coming soon">
          <p className="max-w-prose text-base leading-relaxed text-foreground/90">
            i&apos;m working on creating my own music. snippets of my work will appear here soon!
          </p>
        </MusicSection>

        {ONE_PAGER_ENABLED && (
          <footer className="mt-20 border-t border-border/60 pt-6">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Ola Ogunsanya
            </p>
          </footer>
        )}
      </div>
    </div>
  );
}
