'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
}

export function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        // overflow-hidden をここに置くと、ボタンのフォーカスリング（外側に描かれる）が
        // 丸ごとクリップされて見えなくなる。角丸は中身が収まるので clip は不要で、
        // height を畳む側（回答パネル）だけが overflow-hidden を持てばよい。
        <div key={i} className="bg-white rounded-xl border border-[#E5E7EB]">
          <button
            id={`faq-q-${i}`}
            className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer rounded-xl"
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            aria-expanded={openIndex === i}
            aria-controls={`faq-a-${i}`}
          >
            <div className="flex items-start gap-3">
              <span aria-hidden="true" className="text-[#856A38] font-bold text-lg leading-none mt-0.5">
                Q
              </span>
              <span className="font-bold text-[#1A2744] text-base">{item.question}</span>
            </div>
            <motion.span
              aria-hidden="true"
              animate={{ rotate: openIndex === i ? 45 : 0 }}
              transition={{ duration: 0.2 }}
              className="text-[#856A38] text-2xl font-light flex-shrink-0"
            >
              +
            </motion.span>
          </button>

          {/* 回答は常時DOMに置く（height:0で畳む）— JS非実行のAIクローラーにも本文を読ませるため */}
          <motion.div
            id={`faq-a-${i}`}
            /* 閉じている間は role を外す。height:0 / opacity:0 は見た目を畳むだけで
               支援技術からは読めてしまい、常時 landmark にすると aria-expanded="false" と
               矛盾して全問の回答が読み上げられる。
               （本文自体は AI クローラー向けに DOM へ残す方針なので hidden は使わない） */
            role={openIndex === i ? 'region' : undefined}
            aria-labelledby={openIndex === i ? `faq-q-${i}` : undefined}
            initial={false}
            animate={{
              height: openIndex === i ? 'auto' : 0,
              opacity: openIndex === i ? 1 : 0,
              // height:0 / opacity:0 は見た目を畳むだけで支援技術からは読めてしまう。
              // visibility を畳んで初めて読み上げから外れる（展開時は即 visible に戻す）。
              visibility: openIndex === i ? 'visible' : 'hidden',
            }}
            transition={{
              duration: 0.3,
              ease: 'easeInOut',
              visibility: { delay: openIndex === i ? 0 : 0.3 },
            }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-5 flex gap-3">
              <span aria-hidden="true" className="text-[#05702F] font-bold text-lg leading-none mt-0.5 flex-shrink-0">
                A
              </span>
              <p className="text-[#5B6472] leading-relaxed">{item.answer}</p>
            </div>
          </motion.div>
        </div>
      ))}
    </div>
  );
}
