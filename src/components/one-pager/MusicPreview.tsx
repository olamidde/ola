"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type Track = {
  isPlaying: boolean;
  title: string | null;
  artist: string | null;
  albumImageUrl: string | null;
};

export function MusicPreview({ fallback }: { fallback: string }) {
  const [track, setTrack] = useState<Track | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/spotify?type=now-playing")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: Track | null) => {
        if (!cancelled && data?.title) setTrack(data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  if (!track) {
    return <span className="block truncate text-sm text-muted-foreground">{fallback}</span>;
  }

  return (
    <span className="flex items-center gap-2 text-sm text-muted-foreground">
      {track.albumImageUrl && (
        <Image
          src={track.albumImageUrl}
          alt=""
          width={20}
          height={20}
          className="h-5 w-5 shrink-0 rounded object-cover grayscale"
        />
      )}
      <span className="min-w-0 truncate">
        <span className="text-foreground/85">{track.title}</span>
        {track.artist && <> · {track.artist}</>}
      </span>
      {track.isPlaying && (
        <span className="flex h-3 shrink-0 items-end gap-0.5" role="img" aria-label="now playing">
          {[0, 0.2, 0.4].map((delay) => (
            <span
              key={delay}
              className="eq-bar w-0.5 rounded-full bg-foreground/70"
              style={{ animationDelay: `${delay}s` }}
            />
          ))}
        </span>
      )}
    </span>
  );
}
