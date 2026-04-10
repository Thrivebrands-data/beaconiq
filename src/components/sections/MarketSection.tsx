"use client";

import { ChartLineUp, TreeStructure, Cpu, Crosshair } from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import AnimatedContent from "@/components/AnimatedContent";
import { MARKET_ITEMS } from "@/lib/data";

const ICON_MAP = { ChartLineUp, TreeStructure, Cpu, Crosshair } as const;

interface SectionProps {
  id?: string;
}

export default function MarketSection({ id }: SectionProps) {
  return (
    <section id={id} className="py-20 lg:py-28 px-4 lg:px-8">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Left: content */}
          <div className="w-full lg:w-[55%] space-y-8">
            <Badge variant="outline" className="text-[10px] tracking-widest uppercase text-[var(--color-text-muted)] border-[var(--color-border-subtle)]">
              Market Opportunity
            </Badge>
            <h2 className="font-[family-name:--font-display] text-3xl lg:text-5xl font-bold text-[var(--color-text)]">
              A Market Primed for Disruption
            </h2>

            <div className="space-y-0">
              {MARKET_ITEMS.map((item, i) => {
                const Icon = ICON_MAP[item.icon];
                return (
                  <AnimatedContent key={item.title} direction="horizontal" distance={40} delay={i * 100} duration={0.6}>
                    <div className="border-l border-[var(--color-cyan)]/30 pl-4 py-4">
                      <div className="flex items-start gap-3">
                        <Icon size={28} weight="duotone" className="text-[var(--color-cyan)] shrink-0 mt-0.5" />
                        <div>
                          <h3 className="font-semibold text-[var(--color-text)] text-base">{item.title}</h3>
                          <p className="text-sm text-[var(--color-text-muted)] mt-1">{item.description}</p>
                        </div>
                      </div>
                    </div>
                  </AnimatedContent>
                );
              })}
            </div>
          </div>

          {/* Right: atmospheric visual */}
          <div className="hidden lg:block w-[45%]">
            <div className="h-full min-h-[400px] rounded-2xl bg-gradient-to-br from-[var(--color-surface)] to-[var(--color-surface-2)] border border-[var(--color-border-subtle)] relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-gold)]/5 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[var(--color-gold)]/8 to-transparent blur-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
