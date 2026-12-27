"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Music, ExternalLink } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface Track {
  title: string;
  artist: string;
  album: string | null;
  albumImageUrl: string | null;
  songUrl: string | null;
}

export function TopTracks() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [timeRange, setTimeRange] = useState<string>("medium_term");

  useEffect(() => {
    const fetchTracks = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `/api/spotify?type=top-tracks&time_range=${timeRange}&limit=10`
        );

        if (!res.ok) {
          throw new Error("Failed to fetch top tracks");
        }

        const data = await res.json();
        setTracks(data.tracks ?? []);
        setError(null);
      } catch (err) {
        console.error("Error fetching top tracks:", err);
        setError("Couldn't load top tracks");
      } finally {
        setLoading(false);
      }
    };

    fetchTracks();
  }, [timeRange]);

  const timeRangeLabels: Record<string, string> = {
    short_term: "last 4 weeks",
    medium_term: "last 6 months",
    long_term: "all time",
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center gap-3">
            <Skeleton className="h-4 w-4" />
            <Skeleton className="h-10 w-10 rounded-md" />
            <div className="space-y-1 flex-1">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center p-4 text-center">
        <Music className="h-16 w-16 text-muted-foreground mb-4" />
        <p className="text-lg font-medium">Couldn&apos;t load top tracks</p>
        <p className="text-sm text-muted-foreground">Try again later</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Time range selector */}
      <div className="flex justify-center gap-2">
        {Object.entries(timeRangeLabels).map(([value, label]) => (
          <button
            key={value}
            onClick={() => setTimeRange(value)}
            className={`px-3 py-1 text-xs rounded-full transition-colors ${
              timeRange === value
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Track list */}
      <ol className="space-y-3">
        {tracks.map((track, index) => (
          <li key={index}>
            <a
              href={track.songUrl ?? undefined}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors group"
            >
              <span className="text-sm font-medium text-muted-foreground w-5 text-right">
                {index + 1}
              </span>

              {track.albumImageUrl ? (
                <div className="relative h-10 w-10 rounded-md overflow-hidden flex-shrink-0">
                  <Image
                    src={track.albumImageUrl}
                    alt={track.album ?? "Album cover"}
                    fill
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="h-10 w-10 bg-muted rounded-md flex items-center justify-center flex-shrink-0">
                  <Music className="h-5 w-5 text-muted-foreground" />
                </div>
              )}

              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{track.title}</p>
                <p className="text-xs text-muted-foreground truncate">
                  {track.artist}
                </p>
              </div>

              <ExternalLink className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
            </a>
          </li>
        ))}
      </ol>

      {tracks.length === 0 && (
        <p className="text-center text-sm text-muted-foreground">
          No top tracks available yet
        </p>
      )}
    </div>
  );
}
