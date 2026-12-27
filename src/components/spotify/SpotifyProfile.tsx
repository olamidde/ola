"use client";

import { useEffect, useState } from "react";
import { User } from "lucide-react";
import { Artwork, MusicNote, MusicSkeleton, SpotifyLink } from "./MusicUi";

interface ProfileData {
  displayName: string | null;
  imageUrl: string | null;
  profileUrl: string | null;
  followers: number | null;
  country: string | null;
}

export function SpotifyProfile() {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/spotify?type=profile");

        if (!res.ok) {
          throw new Error("Failed to fetch profile");
        }

        const data = await res.json();
        setProfile(data);
        setError(null);
      } catch (err) {
        console.error("Error fetching Spotify profile:", err);
        setError("Couldn't load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) return <MusicSkeleton round />;

  if (error || !profile || !profile.displayName) {
    return <MusicNote title="no profile to show yet" detail="check back later" />;
  }

  const details = [
    profile.followers != null ? `${profile.followers.toLocaleString()} followers` : null,
    profile.country,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <SpotifyLink
      href={profile.profileUrl}
      label={details ? "view on spotify" : ""}
      className="gap-3.5 border border-border/60 px-4 py-3 hover:border-foreground/25"
    >
      <Artwork
        src={profile.imageUrl}
        alt={profile.displayName || "Profile"}
        size={36}
        round
        Fallback={User}
      />
      <span className="min-w-0 flex-1">
        <span className="block truncate font-medium text-foreground">{profile.displayName}</span>
        {(details || profile.profileUrl) && (
          <span className="block truncate text-sm text-muted-foreground">
            {details || "view on spotify"}
          </span>
        )}
      </span>
    </SpotifyLink>
  );
}
