import Link from "next/link";
import {
  ArrowUpRight,
  Headphones,
  Link2,
  Mail,
  PenLine,
  type LucideIcon,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { writingPosts } from "@/content/writing";
import { links } from "@/content/links";
import { ExperienceList } from "./ExperienceList";
import { MusicPreview } from "./MusicPreview";
import { ScrollReveal } from "./ScrollReveal";
import { SectionNav } from "./SectionNav";

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const socials = [
  { label: "email", href: "mailto:olamideogunsanya@outlook.com", Icon: Mail },
  { label: "github", href: "https://github.com/olamidde", Icon: FaGithub },
  {
    label: "linkedin",
    href: "https://linkedin.com/in/ola-ogunsanya",
    Icon: FaLinkedin,
  },
  { label: "x", href: "https://x.com/olaogn", Icon: XIcon },
];

const latestPost = writingPosts[0];
const featuredLink = links[0];

const elsewhere: {
  label: string;
  href: string;
  Icon: LucideIcon;
  preview: React.ReactNode;
}[] = [
  {
    label: "writing",
    href: "/writing",
    Icon: PenLine,
    preview: latestPost ? (
      <span className="block truncate text-sm text-muted-foreground">
        <span className="text-foreground/85">{latestPost.title.toLowerCase()}</span>
        {" · "}
        {latestPost.date.toLowerCase()}
      </span>
    ) : (
      <span className="block text-sm text-muted-foreground">
        thoughts, reflections, and essays
      </span>
    ),
  },
  {
    label: "music",
    href: "/music",
    Icon: Headphones,
    preview: <MusicPreview fallback="what i'm listening to and making" />,
  },
  {
    label: "links",
    href: "/links",
    Icon: Link2,
    preview: featuredLink ? (
      <span className="block truncate text-sm text-muted-foreground">
        <span className="text-foreground/85">{links.length} saved</span>
        {" · "}
        {featuredLink.title.toLowerCase()}
      </span>
    ) : (
      <span className="block text-sm text-muted-foreground">
        papers, books, and things i love
      </span>
    ),
  },
];

function SocialLinks({ className }: { className?: string }) {
  return (
    <div className={className}>
      {socials.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          aria-label={label}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border/60 text-muted-foreground transition-colors hover:border-border hover:bg-muted hover:text-foreground"
        >
          <Icon className="h-4 w-4" />
        </a>
      ))}
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
      {children}
    </h2>
  );
}

export function OnePager() {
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

      <main className="mx-auto w-full max-w-2xl px-6 py-16 sm:py-24">
        {/* Hero */}
        <header className="reveal" style={{ animationDelay: "0.02s" }}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                ola ogunsanya
              </h1>
              <p className="text-sm text-muted-foreground sm:text-base">
                software engineer{" "}
                <span className="text-foreground/70">@ spacexsi</span> · nyc
              </p>
            </div>
            <ThemeToggle />
          </div>

          <div className="mt-8 space-y-4 text-base leading-relaxed text-foreground/90">
            <p>solving coding at spacexsi</p>
          </div>
        </header>

        <SectionNav />

        {/* Experience */}
        <ScrollReveal id="experience" className="mt-12">
          <SectionLabel>experience</SectionLabel>
          <ExperienceList />
        </ScrollReveal>

        {/* Elsewhere */}
        <ScrollReveal id="elsewhere" className="mt-16">
          <SectionLabel>elsewhere</SectionLabel>
          <div className="grid grid-cols-1 gap-2">
            {elsewhere.map(({ label, preview, href, Icon }) => (
              <Link
                key={href}
                href={href}
                className="group flex items-center justify-between gap-4 rounded-xl border border-border/60 px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/25 hover:bg-muted/40 active:translate-y-0 motion-reduce:transition-none"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border/60 bg-muted/40 text-muted-foreground transition-colors group-hover:text-foreground">
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="font-medium text-foreground">{label}</p>
                    {preview}
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
              </Link>
            ))}
          </div>
        </ScrollReveal>

        {/* Contact */}
        <ScrollReveal id="contact" className="mt-16">
          <SectionLabel>get in touch</SectionLabel>
          <p className="max-w-prose text-base leading-relaxed text-foreground/90">
            The best way to reach me is email. I&apos;m always happy to chat about
            ai, music, or building ambitious things from scratch.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="mailto:olamideogunsanya@outlook.com"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Mail className="h-4 w-4" />
              say hello
            </a>
            <SocialLinks className="flex items-center gap-2" />
          </div>
        </ScrollReveal>

        <footer className="mt-20 border-t border-border/60 pt-6">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Ola Ogunsanya
          </p>
        </footer>
      </main>
    </div>
  );
}
