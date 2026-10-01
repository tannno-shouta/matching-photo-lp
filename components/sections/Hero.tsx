'use client';

import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Button } from '../ui/Button';
import { LINE_URL, STATS } from '@/lib/constants';

// 0.15 x 7 要素 = 1 秒以上かけて組み上がっていた。待たせずに全体を見せる
const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  // 動画はマウント後にのみ挿入（SSRのHTMLには含めない）。省データ・低速回線では出さない
  const [allowVideo, setAllowVideo] = useState(false);
  // 自動再生が実際に始まるまで透明のまま（省電力モード等で再生されない環境は静止画のまま）
  const [videoPlaying, setVideoPlaying] = useState(false);

  useEffect(() => {
    type ConnectionInfo = { saveData?: boolean; effectiveType?: string };
    const connection = (navigator as Navigator & { connection?: ConnectionInfo }).connection;
    const slow = connection?.saveData || /(^|\b)(slow-2g|2g)$/.test(connection?.effectiveType ?? '');
    if (!slow) setAllowVideo(true);
  }, []);

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-[#1A2744]">

      {/* 背景動画（いいね0→撮影→通知→彼女 の15秒ストーリーループ）。再生されない環境はグラデーションのみ */}
      {allowVideo && !shouldReduceMotion && (
        <video
          className="absolute inset-x-0 top-[27%] -translate-y-1/2 w-full aspect-[16/11] object-cover [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)] sm:inset-0 sm:top-0 sm:translate-y-0 sm:h-full sm:aspect-auto sm:[mask-image:none] transition-opacity duration-1000"
          style={{ opacity: videoPlaying ? 0.45 : 0, objectPosition: 'center 30%' }}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onPlaying={() => setVideoPlaying(true)}
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src="/videos/hero.webm" type="video/webm" />
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
      )}

      {/* 可読性スクリム。動画の明るいフレームでも文字のコントラストを保つための“機能”で、
          ここが唯一残す重ね物。削除した装飾は、ノイズ / 円2枚 / 縦ライン2本 / diagonal の計6枚。
          どれも意味を持たず、写真と動画という本来の主役を濁らせていた。 */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[#1A2744]/70 via-[#1A2744]/45 to-[#1A2744]/80"
      />

      {/* コンテンツ */}
      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center text-white pt-20 pb-16"
        variants={containerVariants}
        initial={shouldReduceMotion ? 'visible' : 'hidden'}
        animate="visible"
      >
        {/* バッジ */}
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-flex items-center gap-2 bg-[#C9A96E]/15 border border-[#C9A96E]/50 text-[#C9A96E] text-sm font-bold px-5 py-2.5 rounded-full tracking-widest uppercase">
            <span className="w-1.5 h-1.5 bg-[#C9A96E] rounded-full inline-block" aria-hidden="true" />
            福岡の男性向け &quot;垢抜け&quot;プロフ撮影
          </span>
        </motion.div>

        {/* メインコピー */}
        <motion.h1
          variants={itemVariants}
          className="text-[1.75rem] sm:text-[2rem] lg:text-[2.5rem] font-bold leading-snug mb-6"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          マッチングは、
          <span className="text-[#E8C97A]">写真が9割。</span>
          <br />
          福岡で<span className="text-[#E8C97A]">垢抜けて</span>、<br />
          最高の1枚を。
        </motion.h1>

        {/* サブコピー */}
        <motion.p
          variants={itemVariants}
          className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-4 leading-relaxed"
        >
          撮るだけじゃない。服装・髪・表情を整え、<strong className="text-white">好み女性に刺さるロケ</strong>で撮る&quot;オールインワン型&quot;。
        </motion.p>
        <motion.p
          variants={itemVariants}
          className="text-base text-white/50 mb-10 tracking-wide"
        >
          福岡で、<strong className="text-white/70">&quot;撮る前の垢抜け&quot;</strong>までやるから、写真1枚で出会いが変わる。
        </motion.p>

        {/* CTA */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
          <Button href={LINE_URL} external variant="cta" size="lg" pulse>
            <svg
              aria-hidden="true"
              focusable="false"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            LINEで無料相談する
          </Button>
          <Button href="#pricing" variant="outline" size="lg" className="border-white/40 text-white hover:bg-white hover:text-[#1A2744] backdrop-blur-sm">
            料金を見る
          </Button>
        </motion.div>

        {/* マイクロコピー */}
        <motion.p variants={itemVariants} className="text-white/40 text-xs -mt-8 mb-4 text-center">
          返信24h ・ 相談無料 ・ 全プラン&quot;垢抜け&quot;サポート標準装備
        </motion.p>

        {/* 実績バッジ */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto"
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-white/8 backdrop-blur-sm border border-white/15 rounded-xl px-4 py-3 hover:border-[#C9A96E]/40 transition-colors duration-300"
            >
              <p className="text-2xl font-bold text-[#E8C97A] tabular-nums">
                {stat.suffix.includes('倍') ? stat.value.toFixed(1) : stat.value}
                {stat.suffix}
              </p>
              <p className="text-xs text-white/60 mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>

    </section>
  );
}
