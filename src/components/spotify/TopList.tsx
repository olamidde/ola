"use client";

import { useEffect, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Artwork, MusicNote, MusicSkeleton, SpotifyLink } from "./MusicUi";

const timeRangeLabels: Record<string, string> = {
  short_term: "last 4 weeks",
  medium_term: "last 6 months",
  long_term: "all time",
};

export type TopItem = {
  title: string;
  subtitle?: string;
  imageUrl: string | null;
  imageAlt: string;
  href: string | null;
};

export function TopList<T>({
  type,
  listKey,
  noun,
  toItem,
  round = false,
  Fallback,
}: {
  type: "top-tracks" | "top-artists";
  listKey: "tracks" | "artists";
  noun: string;
  toItem: (entry: T) => TopItem;
  round?: boolean;
  Fallback: LucideIcon;
}) {
  const [entries, setEntries] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [timeRange, setTimeRange] = useState("medium_term");

  useEffect(() => {
    let cancelled = false;

    const fetchEntries = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/spotify?type=${type}&time_range=${timeRange}&limit=10`);
        if (!res.ok) throw new Error(`Failed to fetch ${type}`);
        const data = await res.json();
        if (cancelled) return;
        setEntries(data[listKey] ?? []);
        setError(false);
      } catch (err) {
        if (cancelled) return;
        console.error(`Error fetching ${type}:`, err);
        setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchEntries();
    return () => {
      cancelled = true;
    };
  }, [type, listKey, timeRange]);

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-x-4 gap-y-1" role="group" aria-label={`${noun} time range`}>
        {Object.entries(timeRangeLabels).map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={timeRange === value}
            onClick={() => setTimeRange(value)}
            className={cn(
              "cursor-pointer rounded-sm font-mono text-xs outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring/50",
              timeRange === value
                ? "text-foreground underline decoration-foreground/40 underline-offset-4"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <MusicSkeleton rows={5} round={round} />
      ) : error ? (
        <MusicNote title={`couldn't load ${noun}`} detail="try again later" />
      ) : entries.length === 0 ? (
        <p className="text-sm text-muted-foreground">no {noun} available yet</p>
      ) : (
        <ol>
          {entries.map(toItem).map((item, index) => (
            <li key={index}>
              <SpotifyLink href={item.href} label="open in spotify" className="-mx-3 px-3 py-2">
                <span className="w-5 shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Artwork
                  src={item.imageUrl}
                  alt={item.imageAlt}
                  size={36}
                  round={round}
                  Fallback={Fallback}
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-foreground">
                    {item.title}
                  </span>
                  {item.subtitle && (
                    <span className="block truncate text-xs text-muted-foreground">
                      {item.subtitle}
                    </span>
                  )}
                </span>
              </SpotifyLink>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
