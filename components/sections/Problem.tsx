"use client";

import { motion } from "motion/react";
import { problem } from "@/lib/content";
import { stagger, viewport } from "@/lib/motion";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { sceneParts, scenes } from "@/components/illustrations/scenes";

export function Problem() {
  return (
    <Section id="problem">
      <SectionHeader eyebrow={problem.eyebrow} title={problem.title} sub={problem.sub} />
      <motion.div
        className="grid gap-6 px-4 pt-10 pb-16 sm:px-6 md:grid-cols-2 md:pt-14 md:pb-20 lg:grid-cols-3 lg:px-10"
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        variants={{ hidden: {}, show: { transition: { staggerChildren: stagger.cards + 0.06 } } }}
      >
        {problem.cards.map((c, i) => (
          <FeatureCard key={c.title} scene={scenes[c.art]} parts={sceneParts[c.art]} delay={i * 0.18} {...c} />
        ))}
      </motion.div>
    </Section>
  );
}
