"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button as MovingBorderButton } from "@/components/ui/moving-border";
import AnimatedContent from "@/components/AnimatedContent";
import { REVENUE_STREAMS, GROWTH_STRATEGIES } from "@/lib/data";

interface SectionProps {
  id?: string;
}

export default function BusinessModelSection({ id }: SectionProps) {
  return (
    <section id={id} className="py-20 lg:py-28 px-4 lg:px-8">
      <div className="max-w-[1200px] mx-auto space-y-12">
        <div className="space-y-4">
          <Badge variant="outline" className="text-[10px] tracking-widest uppercase text-[var(--color-text-muted)] border-[var(--color-border-subtle)]">
            Business Model
          </Badge>
          <h2 className="font-[family-name:--font-display] text-3xl lg:text-5xl font-bold text-[var(--color-text)]">
            Diversified Revenue. Scalable by Design.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Revenue Streams */}
          <div className="space-y-6">
            <h3 className="text-sm font-semibold tracking-widest uppercase text-[var(--color-text-muted)]">
              Revenue Streams
            </h3>
            <div className="space-y-4">
              {REVENUE_STREAMS.map((item, i) => (
                <AnimatedContent key={item.title} direction="vertical" distance={30} delay={i * 100} duration={0.5}>
                  <MovingBorderButton
                    as="div"
                    borderRadius="0.75rem"
                    duration={4000}
                    className="bg-[var(--color-surface)] text-left w-full p-0"
                    containerClassName="w-full"
                    borderClassName="bg-[radial-gradient(var(--color-cyan)_40%,transparent_60%)]"
                  >
                    <div className="p-5">
                      <p className="font-semibold text-[var(--color-text)] text-sm">{item.title}</p>
                      <p className="text-xs text-[var(--color-text-muted)] mt-1">{item.description}</p>
                    </div>
                  </MovingBorderButton>
                </AnimatedContent>
              ))}
            </div>
          </div>

          {/* Growth Strategy */}
          <div className="space-y-6">
            <h3 className="text-sm font-semibold tracking-widest uppercase text-[var(--color-text-muted)]">
              Growth Strategy
            </h3>
            <div className="space-y-4">
              {GROWTH_STRATEGIES.map((item, i) => (
                <AnimatedContent key={item.title} direction="vertical" distance={30} delay={i * 100 + 200} duration={0.5}>
                  <Card className="bg-[var(--color-surface)] border-[var(--color-border-subtle)]">
                    <CardHeader>
                      <CardTitle className="text-sm text-[var(--color-text)]">{item.title}</CardTitle>
                      <CardDescription className="text-xs text-[var(--color-text-muted)]">{item.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </AnimatedContent>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
