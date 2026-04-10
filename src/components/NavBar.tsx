"use client";

import { useState } from "react";
import { List, X } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";
import { BRAND, NAV_LINKS } from "@/lib/data";

export default function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[var(--color-bg)]/80 border-b border-[var(--color-border-subtle)]">
      <nav className="max-w-[1200px] mx-auto flex items-center justify-between px-4 lg:px-8 h-16">
        {/* Left: Wordmark */}
        <a href="#" className="flex items-center gap-2 shrink-0">
          <span className="font-[family-name:--font-display] text-lg font-bold text-[var(--color-text)]">
            {BRAND.name}
          </span>
          <Badge variant="outline" className="text-[10px] text-[var(--color-text-muted)] border-[var(--color-border-subtle)]">
            {BRAND.tagline}
          </Badge>
        </a>

        {/* Center: Desktop nav links */}
        <div className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-cyan)] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right: CTA + Mobile hamburger */}
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            className="hidden md:inline-flex border-[var(--color-cyan)] text-[var(--color-cyan)] hover:bg-[var(--color-cyan-dim)] hover:text-[var(--color-cyan-hover)]"
            asChild
          >
            <a href="#contact">Get in Touch</a>
          </Button>

          {/* Mobile hamburger */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden text-[var(--color-text)]"
                aria-label="Open navigation menu"
              >
                <List size={24} />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-[var(--color-surface)] border-[var(--color-border-subtle)] w-72">
              <SheetHeader>
                <SheetTitle className="font-[family-name:--font-display] text-[var(--color-text)]">
                  {BRAND.name}
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-4 mt-8 px-4">
                {NAV_LINKS.map((link) => (
                  <SheetClose key={link.href} asChild>
                    <a
                      href={link.href}
                      className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors py-2"
                    >
                      {link.label}
                    </a>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Button
                    variant="outline"
                    className="mt-4 border-[var(--color-cyan)] text-[var(--color-cyan)] hover:bg-[var(--color-cyan-dim)]"
                    asChild
                  >
                    <a href="#contact">Get in Touch</a>
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
