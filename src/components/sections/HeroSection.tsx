"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import ShinyText from "@/components/ShinyText";
import { BRAND } from "@/lib/data";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <BackgroundBeams className="absolute inset-0 z-0" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 lg:px-8 w-full py-32 lg:py-0">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-12 lg:gap-16">
          {/* Left content — 55% */}
          <div className="w-full lg:w-[55%] space-y-8">
            {/* Thrive Global label */}
            <div>
              <ShinyText
                text="by Thrive Global"
                className="text-sm tracking-widest uppercase"
                color="rgba(255,255,255,0.8)"
                shineColor="var(--color-cyan)"
                speed={3}
              />
            </div>

            {/* Main headline — only h1 on the page */}
            <h1 className="font-[family-name:--font-display] text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-[1.08] text-white">
              Intelligent Technology for a Smarter Enterprise
            </h1>

            {/* Animated subheading */}
            <div className="max-w-xl">
              <TextGenerateEffect
                words="Beacon IQ develops AI-driven software, intelligent hardware, and integrated smart solutions — empowering businesses to make faster, data-driven decisions."
                className="text-base lg:text-lg !text-white/80 [&_*]:!text-white/80 font-[family-name:--font-body] leading-relaxed !font-normal"
                duration={0.4}
              />
            </div>

            {/* Pill tags */}
            <div className="flex flex-wrap gap-2">
              {BRAND.pillars.map((pillar) => (
                <Badge
                  key={pillar}
                  variant="outline"
                  className="text-xs text-[var(--color-cyan)] border-[var(--color-cyan)]/30 bg-[var(--color-cyan-dim)]"
                >
                  {pillar}
                </Badge>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-2">
              <Button
                size="lg"
                className="bg-[var(--color-cyan)] text-[var(--color-text-inverse)] hover:bg-[var(--color-cyan-hover)] font-semibold"
                asChild
              >
                <a href="#products">Explore Our Platform</a>
              </Button>
              <Button
                variant="ghost"
                size="lg"
                className="text-white/80 hover:text-white hover:bg-[var(--color-surface)]"
                asChild
              >
                <a href="#contact">View Pitch Deck</a>
              </Button>
            </div>
          </div>

          {/* Right visual — 45% (ambient glow, beams shine through) */}
          <div className="hidden lg:flex w-[45%] items-center justify-center">
            <div className="relative w-80 h-80">
              <div className="absolute inset-0 rounded-full bg-[var(--color-cyan)]/5 blur-3xl" />
              <div className="absolute inset-8 rounded-full bg-[var(--color-gold)]/5 blur-2xl" />
              <div className="absolute inset-16 rounded-full border border-[var(--color-border-subtle)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

