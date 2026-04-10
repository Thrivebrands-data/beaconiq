"use client";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { SparklesCore } from "@/components/ui/sparkles";
import FadeContent from "@/components/FadeContent";
import { ABOUT } from "@/lib/data";

interface SectionProps {
  id?: string;
}

export default function AboutSection({ id }: SectionProps) {
  return (
    <section id={id} className="py-20 lg:py-28 px-4 lg:px-8">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Left: content — 60% */}
          <div className="w-full lg:w-[60%] space-y-8">
            <Badge variant="outline" className="text-[10px] tracking-widest uppercase text-[var(--color-text-muted)] border-[var(--color-border-subtle)]">
              About Beacon IQ
            </Badge>

            <FadeContent duration={800} delay={0}>
              <h2 className="font-[family-name:--font-display] text-3xl lg:text-5xl font-bold text-[var(--color-text)]">
                {ABOUT.heading}
              </h2>
            </FadeContent>

            <FadeContent duration={800} delay={200}>
              <p className="text-base text-[var(--color-text-muted)] leading-relaxed">
                {ABOUT.body}
              </p>
            </FadeContent>

            <Separator className="bg-[var(--color-divider)]" />

            {/* Mission block */}
            <FadeContent duration={800} delay={400}>
              <div className="bg-[var(--color-surface)] border-l-2 border-[var(--color-gold)] rounded-lg p-6">
                <h3 className="font-[family-name:--font-display] text-xl font-semibold text-[var(--color-text)] mb-3">
                  {ABOUT.missionHeading}
                </h3>
                <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                  {ABOUT.missionBody}
                </p>
              </div>
            </FadeContent>
          </div>

          {/* Right: visual — 40% */}
          <div className="hidden lg:block w-[40%]">
            <div className="h-full min-h-[500px] rounded-3xl overflow-hidden relative bg-[var(--color-surface)]">
              <SparklesCore
                id="about-sparkles"
                background="transparent"
                minSize={0.6}
                maxSize={1.4}
                particleDensity={60}
                particleColor="var(--color-cyan)"
                className="absolute inset-0 w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-surface)] via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
