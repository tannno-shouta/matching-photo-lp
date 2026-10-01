'use client';

import { motion } from 'framer-motion';
import { Button } from './Button';
import { LINE_URL } from '@/lib/constants';

interface PricingCardProps {
  name: string;
  price: number;
  duration: string;
  photos: number;
  features: string[];
  isRecommended?: boolean;
  ctaText: string;
  index: number;
}

export function PricingCard({
  name,
  price,
  duration,
  photos,
  features,
  isRecommended = false,
  ctaText,
  index,
}: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className={`relative rounded-2xl p-6 flex flex-col ${
        isRecommended
          ? 'bg-[#1A2744] text-white shadow-2xl scale-105 ring-2 ring-[#C9A96E]'
          : 'bg-white text-[#1A1A1A] shadow-md border border-[#E5E7EB] hover:border-[#C9A96E]/30 hover:shadow-lg transition-[border-color,box-shadow] duration-300'
      }`}
    >
      {/* おすすめリボンバッジ。背景の diagonal パターンと上部ゴールド罫は削除したが、
          「紺の面 + ゴールドのリング + 1.05 倍のスケール」という強調は CVR 要素なので残す。 */}
      {isRecommended && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
          <div
            className="text-[#1A2744] text-xs font-bold px-5 py-1.5 rounded-full tracking-wider"
            style={{
              background: 'linear-gradient(135deg, #C9A96E 0%, #E8C97A 50%, #C9A96E 100%)',
            }}
          >
            最人気プラン
          </div>
        </div>
      )}

      <div className={`relative z-10 mb-6 ${isRecommended ? 'mt-6' : 'mt-0'}`}>
        <p className={`text-xs font-bold tracking-widest uppercase mb-3 ${isRecommended ? 'text-[#C9A96E]' : 'text-[#5B6472]'}`}>
          {name}
        </p>
        <div className="flex items-end gap-1 mb-1">
          <span
            className={`text-4xl font-bold tabular-nums ${isRecommended ? 'text-[#E8C97A]' : 'text-[#1A2744]'}`}
          >
            ¥{price.toLocaleString()}
          </span>
          <span className={`text-sm mb-1 ${isRecommended ? 'text-white/60' : 'text-[#5B6472]'}`}>/回</span>
        </div>
        <div className={`flex gap-4 text-xs ${isRecommended ? 'text-white/60' : 'text-[#5B6472]'}`}>
          <span>所要時間 {duration}</span>
          <span>納品 {photos}枚</span>
        </div>
      </div>

      <ul className="relative z-10 flex-1 space-y-2.5 mb-8">
        {features.map((f, i) => (
          <li key={i} className="flex items-start gap-2 text-sm">
            <svg
              aria-hidden="true"
              focusable="false"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`mt-1 flex-shrink-0 ${isRecommended ? 'text-[#C9A96E]' : 'text-[#856A38]'}`}
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
            <span className={isRecommended ? 'text-white/90' : 'text-[#5B6472]'}>{f}</span>
          </li>
        ))}
      </ul>

      <div className="relative z-10">
        <Button
          href={LINE_URL}
          external
          variant={isRecommended ? 'cta' : 'outline'}
          size="md"
          className="w-full"
          pulse={isRecommended}
        >
          {ctaText}
        </Button>
      </div>
    </motion.div>
  );
}
