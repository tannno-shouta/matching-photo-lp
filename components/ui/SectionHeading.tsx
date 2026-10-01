'use client';

import { motion, useReducedMotion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
  /** 菱形の区切りを出すか。章の切れ目だけに置く。
   *  全セクションに出していた頃は「区切り」として機能せず、ただの模様になっていた。 */
  divider?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = true,
  light = false,
  divider = false,
}: SectionHeadingProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`mb-12 ${center ? 'text-center' : ''}`}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
    >
      {eyebrow && (
        <p
          className={`font-semibold tracking-widest text-sm uppercase mb-3 ${
            light ? 'text-[#C9A96E]' : 'text-[#856A38]'
          }`}
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-3xl md:text-4xl font-bold leading-tight mb-4 text-balance ${
          light ? 'text-white' : 'text-[#1A2744]'
        }`}
        /* 和文は詰めすぎると読みにくいので -0.01em まで。欧文の -0.025em 相当は入れない */
        style={{ fontFamily: 'var(--font-heading)', letterSpacing: '-0.01em' }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-base md:text-lg max-w-2xl text-pretty ${center ? 'mx-auto' : ''} ${
            light ? 'text-white/80' : 'text-[#5B6472]'
          }`}
        >
          {subtitle}
        </p>
      )}
      {/* 菱形モチーフ ── ◇ ── 章の切れ目だけに置く */}
      {divider && (
        <div
          aria-hidden="true"
          className={`flex items-center gap-3 mt-5 ${center ? 'justify-center' : ''}`}
        >
          <div
            className="h-px flex-1 max-w-[60px]"
            style={{ background: 'linear-gradient(to left, #C9A96E, transparent)' }}
          />
          <div
            className="w-1.5 h-1.5 rotate-45 flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #C9A96E 0%, #E8C97A 100%)' }}
          />
          <div
            className="h-px flex-1 max-w-[60px]"
            style={{ background: 'linear-gradient(to right, #C9A96E, transparent)' }}
          />
        </div>
      )}
    </motion.div>
  );
}
