"use client";

import { Music } from "lucide-react";
import { TopList } from "./TopList";

interface Track {
  title: string;
  artist: string;
  album: string | null;
  albumImageUrl: string | null;
  songUrl: string | null;
}

export function TopTracks() {
  return (
    <TopList<Track>
      type="top-tracks"
      listKey="tracks"
      noun="top tracks"
      Fallback={Music}
      toItem={(track) => ({
        title: track.title,
        subtitle: track.artist,
        imageUrl: track.albumImageUrl,
        imageAlt: track.album ?? "Album cover",
        href: track.songUrl,
      })}
    />
  );
}
