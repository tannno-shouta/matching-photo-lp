import Image from 'next/image';
import { PORTFOLIO_IMAGES } from '@/lib/constants';
import { SectionHeading } from '../ui/SectionHeading';

export function Portfolio() {
  return (
    <section className="py-20 px-4 bg-white" id="portfolio">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title="撮影実績・ポートフォリオ"
          subtitle="マッチングアプリでいいねされる自然体の写真を、福岡の人気スポットで撮影しています。"
        />

        {/* サイズ統一グリッド */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {PORTFOLIO_IMAGES.map((img, i) => (
            <div
              key={i}
              className="rounded-xl overflow-hidden group relative"
            >
              <div className="relative w-full aspect-[3/4] bg-[#E5E7EB]">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* ホバーオーバーレイ。写真の明るさに関係なくキャプションを読ませるため 60% → 78% */}
                <div className="absolute inset-0 bg-[#1A2744]/[0.78] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <p className="text-white text-sm font-medium">{img.alt}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-[#5B6472] text-sm mt-8">
          ※ 掲載写真はすべてお客様の許可を得た実績例です
        </p>
      </div>
    </section>
  );
}
