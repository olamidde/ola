"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";

interface CompanyLogoProps {
  company: string;
  className?: string;
}

export function CompanyLogo({ company, className }: CompanyLogoProps) {
  const companyLower = company.toLowerCase();

  // Compact SpaceX X mark, drawn in the foreground color for both themes.
  if (companyLower.startsWith("spacex")) {
    return (
      <span className={cn("relative block w-5 h-5 shrink-0 text-foreground", className)}>
        <svg
          role="img"
          aria-label={`${company} logo`}
          viewBox="0 5.24 14.5 14.5"
          fill="currentColor"
          className="h-full w-full"
        >
          <path d="M0 16.583C3.6 12.8 8.6 9.8 14.5 8.4C10.3 10.3 6.2 13.2 2.797 16.583Z" />
          <path d="M2.948 10.8H.189l3.05 2.23c.45-.3.95-.62 1.42-.9Z" />
          <path d="M6.954 13.767c-.472.321-.945.68-1.398 1.02l2.457 1.796h2.778z" />
        </svg>
      </span>
    );
  }

  const getLogo = () => {
    if (companyLower === "microsoft") {
      return "/images/microsoft-logo.svg";
    }
    if (companyLower === "figma") {
      return "/images/figma-logo.png";
    }
    if (companyLower === "texas robotics" || companyLower === "texas") {
      return "/images/ut_austin.png";
    }
    if (companyLower === "cursor") {
      return "/images/cursor-logo.png";
    }
    if (companyLower.startsWith("graphite")) {
      return "/images/graphite-logo.png";
    }
    
    return null;
  };

  const logo = getLogo();

  if (!logo) {
    return null;
  }

  return (
    <span className={cn("relative block w-5 h-5 shrink-0", className)}>
      <Image
        src={logo}
        alt={`${company} logo`}
        fill
        className="object-contain"
      />
    </span>
  );
}