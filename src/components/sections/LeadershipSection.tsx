"use client";

import { Star, Code, Compass, Database, Handshake, Gear } from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import AnimatedContent from "@/components/AnimatedContent";
import { TEAM_PILLARS } from "@/lib/data";

const ICON_MAP = { Star, Code, Compass, Database, Handshake, Gear } as const;

interface SectionProps {
  id?: string;
}

export default function LeadershipSection({ id }: SectionProps) {
  return (
    <section id={id} className="py-20 lg:py-28 px-4 lg:px-8">
      <div className="max-w-[1200px] mx-auto space-y-12">
        <div className="space-y-4">
          <Badge variant="outline" className="text-[10px] tracking-widest uppercase text-[var(--color-text-muted)] border-[var(--color-border-subtle)]">
            Leadership
          </Badge>
          <h2 className="font-[family-name:--font-display] text-3xl lg:text-5xl font-bold text-[var(--color-text)]">
            The Team Behind Beacon IQ
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM_PILLARS.map((pillar, i) => {
            const Icon = ICON_MAP[pillar.icon];
            return (
              <AnimatedContent key={pillar.role} direction="vertical" distance={30} delay={i * 100} duration={0.5} scale={0.97}>
                <div className="bg-[var(--color-surface)] border border-[var(--color-border-subtle)] rounded-lg p-6 transition-transform duration-300 hover:-translate-y-1 h-full">
                  <Icon size={32} weight="duotone" className="text-[var(--color-text-muted)] mb-4" />
                  <h3 className="font-semibold text-lg text-[var(--color-text)]">{pillar.role}</h3>
                  <p className="text-sm text-[var(--color-text-muted)] mt-2 leading-relaxed">{pillar.description}</p>
                </div>
              </AnimatedContent>
            );
          })}
        </div>
      </div>
    </section>
  );
}
