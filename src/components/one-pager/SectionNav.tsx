"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const sections = [
  { id: "experience", label: "experience" },
  { id: "elsewhere", label: "elsewhere" },
  { id: "contact", label: "contact" },
];

function NavLinks({
  active,
  onSelect,
}: {
  active: string | null;
  onSelect: (id: string) => void;
}) {
  return (
    <ul className="flex items-center gap-1">
      {sections.map(({ id, label }) => (
        <li key={id}>
          <a
            href={`#${id}`}
            onClick={() => onSelect(id)}
            aria-current={active === id ? "location" : undefined}
            className={cn(
              "inline-flex rounded-full px-3 py-1.5 text-xs transition-colors",
              active === id
                ? "bg-muted text-foreground"
                : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
            )}
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function SectionNav() {
  const ref = useRef<HTMLElement>(null);
  const [floating, setFloating] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  // A clicked link stays active until the visitor scrolls away from where
  // the jump landed, since lower sections can share the same scroll position.
  const pinned = useRef<{ id: string; target: number; landed: boolean } | null>(
    null
  );

  const select = (id: string) => {
    const node = document.getElementById(id);
    if (!node) return;
    const margin = parseFloat(getComputedStyle(node).scrollMarginTop) || 0;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    // offsetTop ignores the reveal animation's transform.
    let top = 0;
    for (let el: HTMLElement | null = node; el; el = el.offsetParent as HTMLElement | null) {
      top += el.offsetTop;
    }
    const target = Math.min(maxScroll, Math.max(0, top - margin));
    pinned.current = {
      id,
      target,
      landed: Math.abs(window.scrollY - target) <= 2,
    };
    setActive(id);
  };

  useEffect(() => {
    const update = () => {
      const nav = ref.current;
      if (nav) setFloating(nav.getBoundingClientRect().bottom < 0);

      const pin = pinned.current;
      if (pin) {
        const atTarget = Math.abs(window.scrollY - pin.target) <= 2;
        if (atTarget) pin.landed = true;
        else if (pin.landed) pinned.current = null;
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      let current: string | null = null;
      for (const { id } of sections) {
        const node = document.getElementById(id);
        if (node && node.getBoundingClientRect().top <= window.innerHeight * 0.35) {
          current = id;
        }
      }
      if (atBottom && window.scrollY > 0) current = sections[sections.length - 1].id;
      setActive(pinned.current?.id ?? current);
    };

    const unpin = () => {
      pinned.current = null;
    };
    const inputs = ["wheel", "touchmove", "keydown"] as const;

    update();
    inputs.forEach((type) => window.addEventListener(type, unpin, { passive: true }));
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      inputs.forEach((type) => window.removeEventListener(type, unpin));
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      <nav
        ref={ref}
        aria-label="sections"
        inert={floating}
        className="reveal -ml-3 mt-5"
        style={{ animationDelay: "0.08s" }}
      >
        <NavLinks active={active} onSelect={select} />
      </nav>
      <div
        aria-hidden
        className={cn(
          "pointer-events-none fixed inset-x-0 top-0 z-40 h-20 bg-linear-to-b from-background via-background/80 to-transparent transition-opacity duration-300",
          floating ? "opacity-100" : "opacity-0"
        )}
      />
      <nav
        aria-label="page sections"
        inert={!floating}
        className={cn(
          "fixed left-1/2 top-4 z-50 -translate-x-1/2 rounded-full border border-border bg-background/80 p-1 shadow-sm backdrop-blur transition-all duration-300 motion-reduce:transition-none",
          floating ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"
        )}
      >
        <NavLinks active={active} onSelect={select} />
      </nav>
    </>
  );
}
