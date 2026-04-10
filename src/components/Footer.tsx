"use client";

import { LinkedinLogo, XLogo, EnvelopeSimple } from "@phosphor-icons/react";
import { BRAND } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg)]">
      <div className="max-w-[1200px] mx-auto py-8 px-4 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left: Wordmark */}
        <span className="font-[family-name:--font-display] text-sm font-bold text-[var(--color-text)]">
          {BRAND.name}
        </span>

        {/* Center: Copyright */}
        <p className="text-xs text-[var(--color-text-muted)]">
          &copy; 2025 {BRAND.name} {BRAND.tagline}
        </p>

        {/* Right: Social links */}
        <div className="flex items-center gap-4">
          <a
            href="#"
            aria-label="LinkedIn"
            className="text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
          >
            <LinkedinLogo size={20} weight="regular" />
          </a>
          <a
            href="#"
            aria-label="X (Twitter)"
            className="text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
          >
            <XLogo size={20} weight="regular" />
          </a>
          <a
            href="#"
            aria-label="Email"
            className="text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
          >
            <EnvelopeSimple size={20} weight="regular" />
          </a>
        </div>
      </div>
    </footer>
  );
}
