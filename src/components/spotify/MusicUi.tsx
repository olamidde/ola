import Image from "next/image";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export function MusicSection({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mt-16">
      <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
        {title}
      </h2>
      <p className="mt-2 mb-5 text-sm text-muted-foreground/80">{description}</p>
      {children}
    </section>
  );
}

export function Artwork({
  src,
  alt,
  size,
  round = false,
  Fallback,
}: {
  src: string | null;
  alt: string;
  size: number;
  round?: boolean;
  Fallback: LucideIcon;
}) {
  return (
    <span
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden bg-muted/60 text-muted-foreground",
        round ? "rounded-full" : "rounded-md"
      )}
      style={{ width: size, height: size }}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={`${size}px`}
          className="object-cover grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0"
        />
      ) : (
        <Fallback className="h-4 w-4" aria-hidden />
      )}
    </span>
  );
}

export function SpotifyLink({
  href,
  label,
  className,
  children,
}: {
  href: string | null;
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  if (!href) {
    return <div className={cn("flex items-center gap-3", className)}>{children}</div>;
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group flex items-center gap-3 rounded-xl outline-none transition-colors hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring/50",
        className
      )}
    >
      {children}
      <span className="sr-only">{label}</span>
      <ArrowUpRight
        aria-hidden
        className="h-4 w-4 shrink-0 text-muted-foreground/60 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
      />
    </a>
  );
}

export function MusicNote({ title, detail }: { title: string; detail: string }) {
  return (
    <p className="text-sm text-muted-foreground">
      <span className="text-foreground/85">{title}</span>
      {" · "}
      {detail}
    </p>
  );
}

export function MusicSkeleton({ rows = 1, round = false }: { rows?: number; round?: boolean }) {
  return (
    <div className="space-y-4" aria-hidden>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-3">
          <Skeleton className={cn("h-10 w-10", round && "rounded-full")} />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3.5 w-2/5" />
            <Skeleton className="h-3 w-1/4" />
          </div>
        </div>
      ))}
    </div>
  );
}
