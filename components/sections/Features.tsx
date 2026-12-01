"use client";

import { motion } from "motion/react";
import clsx from "clsx";
import { features } from "@/lib/content";
import { stagger, viewport } from "@/lib/motion";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { sceneParts, scenes } from "@/components/illustrations/scenes";

/** Bento: [wide, narrow] / [narrow, wide]. Reveal order TL → TR → BL → BR. */
export function Features() {
  return (
    <Section id="features">
      <SectionHeader eyebrow={features.eyebrow} title={features.title} sub={features.sub} />
      <motion.div
        className="grid gap-6 px-4 pt-10 pb-16 sm:px-6 md:grid-cols-2 md:pt-14 md:pb-20 lg:grid-cols-5 lg:px-10"
        initial="hidden"
        whileInView="show"
        viewport={{ ...viewport, amount: 0.1 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: stagger.cards } } }}
      >
        {features.cards.map((c, i) => (
          <FeatureCard
            key={c.title}
            className={clsx(c.wide ? "lg:col-span-3" : "lg:col-span-2")}
            scene={scenes[c.art]}
            parts={sceneParts[c.art]}
            grid
            delay={i * 0.5}
            {...c}
          />
        ))}
      </motion.div>
    </Section>
  );
}
