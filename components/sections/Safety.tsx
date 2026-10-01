import { SAFETY_POINTS } from '@/lib/constants';
import { SectionHeading } from '../ui/SectionHeading';

// constants.ts の絵文字をキーに線画へ差し替える（コピーには手を触れない）
const ICONS: Record<string, React.ReactNode> = {
  // LINE 24時間以内返信
  '💬': <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
  // 撮影前カウンセリング
  '📝': (
    <>
      <path d="M8 4H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2" />
      <rect x="8" y="2.5" width="8" height="3.5" rx="1" />
      <path d="M8.5 11.5h7M8.5 15.5h4.5" />
    </>
  ),
  // 前日までキャンセル無料
  '📅': (
    <>
      <rect x="3" y="4.5" width="18" height="16.5" rx="2" />
      <path d="M16 2.5v4M8 2.5v4M3 10h18" />
    </>
  ),
  // プライバシー厳守
  '🔒': (
    <>
      <rect x="4.5" y="10.5" width="15" height="10.5" rx="2" />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
    </>
  ),
};

function SafetyIcon({ emoji }: { emoji: string }) {
  const paths = ICONS[emoji];
  if (!paths) return <span aria-hidden="true">{emoji}</span>;
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#856A38"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths}
    </svg>
  );
}

export function Safety() {
  return (
    <section id="safety" className="py-20 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title="ご依頼前の、安心ポイント"
          subtitle="初めての方でも迷わず一歩踏み出せるように。撮影前から撮影後まで、安心して任せられる仕組みを。"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SAFETY_POINTS.map((point) => (
            <div
              key={point.title}
              className="relative bg-[#FAFAF8] rounded-2xl border border-[#E5E7EB] p-6 hover:border-[#C9A96E]/40 transition-colors duration-300"
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mb-4 bg-[#C9A96E]/12 border border-[#C9A96E]/30"
                aria-hidden="true"
              >
                <SafetyIcon emoji={point.icon} />
              </div>

              <h3 className="text-base font-bold text-[#1A2744] mb-2 leading-snug">
                {point.title}
              </h3>
              <p className="text-sm text-[#5B6472] leading-relaxed">{point.description}</p>
            </div>
          ))}
        </div>

        <p className="text-center text-[#5B6472] text-xs mt-8">
          ※ キャンセル規定・個人情報の詳細はLINEでのご相談時にご説明いたします。
        </p>
      </div>
    </section>
  );
}
