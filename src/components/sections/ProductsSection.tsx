"use client";

import { ArrowRight } from "@phosphor-icons/react";
import { Badge } from "@/components/ui/badge";
import AnimatedContent from "@/components/AnimatedContent";
import { PRODUCTS } from "@/lib/data";

interface SectionProps {
  id?: string;
}

const ACCENT_MAP = {
  cyan: "border-t-[var(--color-cyan)]",
  blue: "border-t-[#3b82f6]",
  gold: "border-t-[var(--color-gold)]",
} as const;

export default function ProductsSection({ id }: SectionProps) {
  return (
    <section id={id} className="py-20 lg:py-28 px-4 lg:px-8">
      <div className="max-w-[1200px] mx-auto space-y-12">
        <div className="space-y-4">
          <Badge variant="outline" className="text-[10px] tracking-widest uppercase text-[var(--color-text-muted)] border-[var(--color-border-subtle)]">
            Products & Services
          </Badge>
          <h2 className="font-[family-name:--font-display] text-3xl lg:text-5xl font-bold text-[var(--color-text)]">
            A Full-Stack AI Ecosystem
          </h2>
        </div>

        {/* Asymmetric bento grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:min-h-[600px]">
          {/* BeaconSense — full left column */}
          <AnimatedContent direction="horizontal" distance={40} delay={0} duration={0.6}>
            <div
              className={`h-full bg-[var(--color-surface)] border border-[var(--color-border-subtle)] border-t-2 ${ACCENT_MAP[PRODUCTS[0].accent]} rounded-lg p-8 flex flex-col justify-between`}
            >
              <div className="space-y-4">
                <h3 className="font-[family-name:--font-display] text-2xl font-bold text-[var(--color-text)]">
                  {PRODUCTS[0].name}
                </h3>
                <p className="text-sm italic text-[var(--color-text-muted)]">{PRODUCTS[0].subtitle}</p>
                <ul className="space-y-3 mt-6">
                  {PRODUCTS[0].features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-[var(--color-text-muted)]">
                      <ArrowRight size={16} weight="bold" className="text-[var(--color-cyan)] shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </AnimatedContent>

          {/* Right column: stacked BeaconMind + AI Services */}
          <div className="flex flex-col gap-6">
            {PRODUCTS.slice(1).map((product, i) => (
              <AnimatedContent key={product.name} direction="horizontal" distance={40} delay={(i + 1) * 150} duration={0.6} reverse>
                <div
                  className={`bg-[var(--color-surface)] border border-[var(--color-border-subtle)] border-t-2 ${ACCENT_MAP[product.accent]} rounded-lg p-8 flex-1`}
                >
                  <h3 className="font-[family-name:--font-display] text-2xl font-bold text-[var(--color-text)]">
                    {product.name}
                  </h3>
                  <p className="text-sm italic text-[var(--color-text-muted)] mt-2">{product.subtitle}</p>
                  <ul className="space-y-3 mt-6">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm text-[var(--color-text-muted)]">
                        <ArrowRight size={16} weight="bold" className="text-[var(--color-cyan)] shrink-0 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedContent>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
