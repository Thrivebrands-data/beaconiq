"use client";

import { ArrowRight } from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import BlurText from "@/components/BlurText";
import FadeContent from "@/components/FadeContent";
import { TECH_VALUE_PROPS, TECH_DIFFERENTIATORS } from "@/lib/data";

interface SectionProps {
  id?: string;
}

export default function TechSection({ id }: SectionProps) {
  return (
    <section id={id} className="py-20 lg:py-28 px-4 lg:px-8">
      <div className="max-w-[1200px] mx-auto space-y-12">
        <div className="space-y-4">
          <Badge variant="outline" className="text-[10px] tracking-widest uppercase text-[var(--color-text-muted)] border-[var(--color-border-subtle)]">
            Technology & Innovation
          </Badge>
          <h2 className="font-[family-name:--font-display] text-3xl lg:text-5xl font-bold text-[var(--color-text)]">
            Built Different. Built to Scale.
          </h2>
        </div>

        {/* Two-column split with tone shift */}
        <div className="grid grid-cols-1 lg:grid-cols-2 rounded-xl overflow-hidden">
          {/* Left: Unique Value Proposition */}
          <div className="bg-[var(--color-surface)] p-8 lg:p-10">
            <h3 className="text-sm font-semibold tracking-widest uppercase text-[var(--color-text-muted)] mb-6">
              Unique Value Proposition
            </h3>
            <ul className="space-y-5">
              {TECH_VALUE_PROPS.map((prop, i) => (
                <FadeContent key={prop} duration={600} delay={i * 150}>
                  <li className="flex items-start gap-3 text-[var(--color-text)]">
                    <ArrowRight size={18} weight="bold" className="text-[var(--color-cyan)] shrink-0 mt-1" />
                    <span className="text-sm leading-relaxed">{prop}</span>
                  </li>
                </FadeContent>
              ))}
            </ul>
          </div>

          {/* Right: Competitive Differentiation */}
          <div className="bg-[var(--color-surface-2)] p-8 lg:p-10">
            <h3 className="text-sm font-semibold tracking-widest uppercase text-[var(--color-text-muted)] mb-6">
              Competitive Differentiation
            </h3>
            <ul className="space-y-5">
              {TECH_DIFFERENTIATORS.map((diff, i) => (
                <FadeContent key={diff} duration={600} delay={i * 150 + 200}>
                  <li className="flex items-start gap-3 text-[var(--color-text)]">
                    <ArrowRight size={18} weight="bold" className="text-[var(--color-cyan)] shrink-0 mt-1" />
                    <span className="text-sm leading-relaxed">{diff}</span>
                  </li>
                </FadeContent>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
