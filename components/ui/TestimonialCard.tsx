'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { Testimonial } from '@/lib/constants';

type TestimonialCardProps = Testimonial & { index: number };

export function TestimonialCard({
  name,
  app,
  before,
  after,
  comment,
  rating,
  index,
  photographerNote,
}: TestimonialCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="relative bg-white rounded-2xl p-6 shadow-md border border-[#E5E7EB] min-w-[300px] max-w-[360px] flex-shrink-0 lg:min-w-0 lg:max-w-none lg:flex-shrink lg:w-full overflow-hidden hover:border-[#C9A96E]/40 hover:shadow-lg transition-[border-color,box-shadow] duration-300"
    >
      {/* 装飾クォート */}
      <div
        className="absolute top-3 right-4 select-none pointer-events-none leading-none"
        style={{
          fontFamily: 'Georgia, serif',
          fontSize: '5rem',
          color: '#C9A96E',
          opacity: 0.12,
          lineHeight: 1,
        }}
      >
        &ldquo;
      </div>

      <div className="flex gap-0.5 mb-3" role="img" aria-label={`5段階中 ${rating}`}>
        {Array.from({ length: rating }).map((_, i) => (
          <svg
            key={i}
            aria-hidden="true"
            focusable="false"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="text-[#C9A96E]"
          >
            <path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.4-5.8-3-5.8 3 1.1-6.4L2.6 9.4l6.5-.9z" />
          </svg>
        ))}
      </div>

      <p className="relative text-[#1A1A1A] text-sm leading-relaxed mb-5 z-10">
        &ldquo;{comment}&rdquo;
      </p>

      {photographerNote && (
        <div className="relative bg-[#1A2744]/[0.04] border-l-4 border-[#C9A96E] rounded-r-lg px-4 py-3 mb-5 z-10">
          <p className="text-[10px] font-bold text-[#856A38] tracking-widest uppercase mb-1.5">
            担当者メモ
          </p>
          <p className="text-xs text-[#1A2744] leading-relaxed">{photographerNote}</p>
        </div>
      )}

      <div className="border-t border-[#E5E7EB] pt-4">
        <div className="flex justify-between items-start">
          <div>
            <p className="font-bold text-[#1A2744] text-sm">{name}</p>
            <p className="text-[#6B7280] text-xs">{app}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-[#6B7280] tracking-wide uppercase mb-1">Result</p>
            <p className="text-xs font-bold text-[#05702F]">
              {before} → {after}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
