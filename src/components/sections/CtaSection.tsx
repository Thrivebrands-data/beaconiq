"use client";

import { Handshake, CurrencyDollar, Wrench } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { BackgroundGradientAnimation } from "@/components/ui/background-gradient-animation";
import AnimatedContent from "@/components/AnimatedContent";
import { CTA_CARDS } from "@/lib/data";

const ICON_MAP = { Handshake, CurrencyDollar, Wrench } as const;

interface SectionProps {
  id?: string;
}

export default function CtaSection({ id }: SectionProps) {
  return (
    <section id={id} className="relative overflow-hidden">
      <BackgroundGradientAnimation
        gradientBackgroundStart="rgb(5, 10, 18)"
        gradientBackgroundEnd="rgb(10, 18, 32)"
        firstColor="0, 194, 255"
        secondColor="15, 26, 46"
        thirdColor="20, 32, 64"
        fourthColor="0, 100, 130"
        fifthColor="10, 18, 32"
        pointerColor="0, 194, 255"
        size="60%"
        blendingValue="hard-light"
        interactive={false}
        containerClassName="!absolute inset-0"
      >
        <div className="absolute inset-0" />
      </BackgroundGradientAnimation>

      <div className="relative z-10 py-20 lg:py-28 px-4 lg:px-8">
        <div className="max-w-[1200px] mx-auto space-y-12">
          {/* Heading — centered */}
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="font-[family-name:--font-display] text-3xl lg:text-5xl font-bold text-[var(--color-text)]">
              The Future is Intelligent
            </h2>
            <p className="text-base text-[var(--color-text-muted)] leading-relaxed">
              Beacon IQ is at the forefront of the AI revolution — combining software, hardware, and intelligence to build the enterprises of tomorrow.
            </p>
          </div>

          {/* 3 CTA cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CTA_CARDS.map((card, i) => {
              const Icon = ICON_MAP[card.icon];
              return (
                <AnimatedContent key={card.title} direction="vertical" distance={30} delay={i * 150} duration={0.5}>
                  <div className="bg-[var(--color-surface)]/80 backdrop-blur-sm border border-[var(--color-border-subtle)] rounded-lg p-6 text-center space-y-4">
                    <Icon size={36} weight="duotone" className="text-[var(--color-cyan)] mx-auto" />
                    <h3 className="font-[family-name:--font-display] text-lg font-semibold text-[var(--color-text)]">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[var(--color-text-muted)]">{card.description}</p>
                    <Button
                      variant="outline"
                      className="border-[var(--color-cyan)] text-[var(--color-cyan)] hover:bg-[var(--color-cyan-dim)] hover:text-[var(--color-cyan-hover)]"
                    >
                      {card.cta}
                    </Button>
                  </div>
                </AnimatedContent>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
