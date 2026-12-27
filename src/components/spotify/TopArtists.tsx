"use client";

import { User } from "lucide-react";
import { TopList } from "./TopList";

interface Artist {
  name: string;
  genres: string[];
  imageUrl: string | null;
  artistUrl: string | null;
  followers: number | null;
}

export function TopArtists() {
  return (
    <TopList<Artist>
      type="top-artists"
      listKey="artists"
      noun="top artists"
      Fallback={User}
      round
      toItem={(artist) => ({
        title: artist.name,
        subtitle: artist.genres?.slice(0, 3).join(", "),
        imageUrl: artist.imageUrl,
        imageAlt: artist.name,
        href: artist.artistUrl,
      })}
    />
  );
}
