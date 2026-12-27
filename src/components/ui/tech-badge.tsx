"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { Code, Database, Server, Globe } from "lucide-react";
import { TechLogo } from "./tech-logo";

interface TechBadgeProps {
  name: string;
  iconType?: "code" | "database" | "server" | "globe";
  className?: string;
  colored?: boolean;
}

// `brand` tints the badge; `light` and `dark` are the label colors for each theme.
const techColors: Record<string, { brand: string; light: string; dark: string }> = {
  typescript: { brand: "#3178c6", light: "#1f5fa8", dark: "#7fb0ea" },
  python: { brand: "#ffd43b", light: "#7d5f00", dark: "#ffd84d" },
  react: { brand: "#61dafb", light: "#0b6a85", dark: "#61dafb" },
  electron: { brand: "#47848f", light: "#2f6570", dark: "#8cc3cc" },
  javascript: { brand: "#f7df1e", light: "#756500", dark: "#f7e04a" },
  azure: { brand: "#0078d4", light: "#0060ad", dark: "#5eb0f5" },
  sql: { brand: "#cc2927", light: "#b3221f", dark: "#f58c89" },
  "t-sql": { brand: "#cc2927", light: "#b3221f", dark: "#f58c89" },
  sharepoint: { brand: "#038387", light: "#006a6e", dark: "#4fc4c7" },
  ros: { brand: "#3b5ba9", light: "#34509a", dark: "#9fb2e6" },
  opencv: { brand: "#5c3ee8", light: "#5236d6", dark: "#a99cf7" },
  firebase: { brand: "#ff9100", light: "#9a4f00", dark: "#ffa733" },
  css: { brand: "#663399", light: "#663399", dark: "#c09ae6" },
  ml: { brand: "#a855f7", light: "#7e22ce", dark: "#cf9bfb" },
  "reinforcement learning": { brand: "#22a06b", light: "#14704a", dark: "#5fcf9c" },
};

export function TechBadge({
  name,
  iconType = "code",
  className,
  colored = false,
}: TechBadgeProps) {
  const colors = colored ? techColors[name.toLowerCase()] : undefined;

  const getIcon = () => {
    // Check if we have a custom logo for this technology
    const customLogos = ["javascript", "typescript", "python", "react", "java"];

    if (customLogos.includes(name.toLowerCase())) {
      return (
        <TechLogo
          name={name}
          className={cn(
            colors &&
              name.toLowerCase() === "react" &&
              "brightness-75 saturate-150 dark:filter-none"
          )}
        />
      );
    }

    // Fall back to generic icons
    switch (iconType) {
      case "database":
        return <Database className="h-3 w-3" />;
      case "server":
        return <Server className="h-3 w-3" />;
      case "globe":
        return <Globe className="h-3 w-3" />;
      case "code":
      default:
        return <Code className="h-3 w-3" />;
    }
  };

  return (
    <div
      style={
        colors
          ? ({
              "--tech-brand": colors.brand,
              "--tech-light": colors.light,
              "--tech-dark": colors.dark,
            } as CSSProperties)
          : undefined
      }
      className={cn(
        "inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full border border-border bg-muted/30",
        colored && "text-muted-foreground",
        colors &&
          "border-[color:color-mix(in_srgb,var(--tech-light)_25%,transparent)] bg-[color:color-mix(in_srgb,var(--tech-brand)_12%,transparent)] text-(--tech-light) dark:border-[color:color-mix(in_srgb,var(--tech-dark)_30%,transparent)] dark:bg-[color:color-mix(in_srgb,var(--tech-brand)_16%,transparent)] dark:text-(--tech-dark)",
        className
      )}
    >
      {getIcon()}
      <span>{name}</span>
    </div>
  );
}
