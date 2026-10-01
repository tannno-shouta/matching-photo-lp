'use client';

import { motion } from 'framer-motion';
import { MATCH_POINTS, PAIN_POINTS } from '@/lib/constants';
import { SectionHeading } from '../ui/SectionHeading';

// 絵文字は OS ごとに字形も色も変わるうえ、線の太さが周囲の SVG と揃わない。
// constants.ts 側の絵文字をキーにして線画に差し替える（コピーには手を触れない）。
const ICONS: Record<string, React.ReactNode> = {
  // スマホの自撮り
  '📱': (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M11 18.5h2" />
    </>
  ),
  // 就活・証明写真のキメすぎ
  '👔': (
    <>
      <path d="M6 21v-2.2a3 3 0 0 1 1.9-2.8L10 15l2 2 2-2 2.1.9a3 3 0 0 1 1.9 2.8V21" />
      <path d="M9 3.5h6l-1 4-2 1.6L10 7.5z" />
    </>
  ),
  // 鏡越しの全身写真
  '🪞': (
    <>
      <rect x="5" y="2.5" width="14" height="19" rx="7" />
      <path d="M9.5 7.5c-1 1.2-1.4 2.6-1.3 4.2" />
    </>
  ),
  // 清潔感
  '✨': (
    <>
      <path d="M12 3.5 13.4 8 18 9.4 13.4 10.8 12 15.3 10.6 10.8 6 9.4 10.6 8z" />
      <path d="M17.5 15.5l.7 2.1 2.1.7-2.1.7-.7 2.1-.7-2.1-2.1-.7 2.1-.7z" />
    </>
  ),
  // 自然体
  '📸': (
    <>
      <path d="M21 19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h3l1.5-2.5h5L16 7h3a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="3.2" />
    </>
  ),
  // ロケーション
  '☕': (
    <>
      <path d="M12 21s6.5-5.4 6.5-10a6.5 6.5 0 1 0-13 0C5.5 15.6 12 21 12 21z" />
      <circle cx="12" cy="10.5" r="2.4" />
    </>
  ),
};

function PointIcon({ emoji }: { emoji: string }) {
  const paths = ICONS[emoji];
  if (!paths) return <span aria-hidden="true">{emoji}</span>;
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths}
    </svg>
  );
}

export function PainPoints() {
  return (
    <section className="py-20 px-4 bg-white" id="pain">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          divider
          eyebrow="Problem"
          title="あなたの写真、マッチしない理由があります"
          subtitle="マッチングアプリで「いいね」が増えない男性の9割は、写真が原因です。心当たりのある写真はありますか？"
        />

        {/* NG例 */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {PAIN_POINTS.map((point, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="relative bg-[#1A2744]/5 border border-[#1A2744]/20 rounded-2xl p-5 overflow-hidden"
            >
              {/* NG バッジ */}
              <div className="absolute top-3 right-3 w-8 h-8 bg-[#1A2744] text-white rounded-full flex items-center justify-center font-bold text-xs leading-none">
                NG
              </div>
              <div className="flex items-start gap-3 pr-8">
                <div className="w-10 h-10 bg-[#1A2744]/8 rounded-full flex items-center justify-center flex-shrink-0 text-[#1A2744]">
                  <PointIcon emoji={point.icon} />
                </div>
                <div>
                  <p className="font-bold text-[#1A2744] text-sm mb-1">{point.title}</p>
                  <p className="text-[#6B7280] text-sm leading-relaxed">{point.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 橋渡し区切り */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="relative text-center mb-12"
        >
          {/* 区切りライン */}
          <div className="flex items-center gap-4 mb-8">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[#C9A96E]/40" />
            <div className="bg-[#1A2744] text-white text-xs font-bold px-5 py-2.5 rounded-full tracking-widest">
              マッチする写真には共通の法則がある
            </div>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[#C9A96E]/40" />
          </div>

          <h3 className="text-2xl font-bold text-[#1A2744]" style={{ fontFamily: 'var(--font-heading)' }}>
            女性が本能的に好む<span className="text-[#856A38]">3つの要素</span>
          </h3>
        </motion.div>

        {/* OK例 */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {MATCH_POINTS.map((point, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="relative bg-[#C9A96E]/8 border border-[#C9A96E]/30 rounded-2xl p-5 overflow-hidden"
            >
              {/* OK バッジ */}
              <div
                className="absolute top-3 right-3 w-8 h-8 text-[#1A2744] rounded-full flex items-center justify-center font-bold text-xs leading-none"
                style={{ background: 'linear-gradient(135deg, #C9A96E 0%, #E8C97A 100%)' }}
              >
                OK
              </div>
              <div className="flex items-start gap-3 pr-8">
                <div className="w-10 h-10 bg-[#C9A96E]/15 rounded-full flex items-center justify-center flex-shrink-0 text-[#856A38]">
                  <PointIcon emoji={point.icon} />
                </div>
                <p className="text-[#1A1A1A] text-sm leading-relaxed font-medium">{point.text}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="text-center text-[#6B7280] mt-10 text-sm"
        >
          「作りすぎない、でもちゃんとした写真」が最も反応される ──
          <br className="sm:hidden" />
          では、なぜ<strong className="text-[#1A2744]">写真で9割が決まる</strong>のか？
        </motion.p>
      </div>
    </section>
  );
}
