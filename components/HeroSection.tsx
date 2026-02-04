import Link from 'next/link';
import { REGIONS } from '@/types';

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-orange-400 via-orange-500 to-yellow-400 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-20">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            みんなでいこ〜よ
          </h1>
          <p className="text-lg md:text-xl opacity-90">
            団体・グループのおでかけをもっと楽しく、もっと便利に
          </p>
        </div>

        {/* Quick search by region */}
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 max-w-4xl mx-auto">
          <h2 className="text-center text-lg font-medium mb-4">
            エリアから探す
          </h2>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
            {REGIONS.map((region) => (
              <Link
                key={region.name}
                href={`/area/${encodeURIComponent(region.name)}`}
                className="bg-white/20 hover:bg-white/30 transition-colors rounded-lg py-2 px-3 text-center text-sm font-medium"
              >
                {region.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Feature badges */}
        <div className="flex flex-wrap justify-center gap-4 mt-8">
          <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
            <span>📝</span>
            <span className="text-sm">実体験レポート</span>
          </div>
          <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
            <span>👥</span>
            <span className="text-sm">団体向け情報</span>
          </div>
          <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
            <span>🚌</span>
            <span className="text-sm">引率者目線</span>
          </div>
        </div>
      </div>
    </section>
  );
}
