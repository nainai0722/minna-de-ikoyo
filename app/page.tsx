import HeroSection from '@/components/HeroSection';
import CategoryBanner from '@/components/CategoryBanner';
import SpotSection from '@/components/SpotSection';
import { getPublicSpots } from '@/lib/firestore';

export const dynamic = 'force-dynamic';

export default async function Home() {
  let spots: Awaited<ReturnType<typeof getPublicSpots>> = [];

  try {
    spots = await getPublicSpots(8);
  } catch (e) {
    console.error('Failed to fetch spots:', e);
    // エラー時は空配列のまま続行
  }

  return (
    <>
      <HeroSection />
      <CategoryBanner />

      <div className="max-w-7xl mx-auto px-4">
        {/* 新着スポット */}
        <SpotSection
          title="新着スポット"
          spots={spots}
          moreLink="/spots"
          moreLinkText="すべて見る"
        />

        {/* ランキング（同じデータを使用、本番はアクセス数などでソート）*/}
        <SpotSection
          title="人気ランキング"
          spots={spots.slice(0, 4)}
          showRank
          moreLink="/ranking"
          moreLinkText="ランキングを見る"
        />

        {/* CTA Section */}
        <section className="py-12 my-8 bg-gradient-to-r from-orange-100 to-yellow-100 rounded-2xl">
          <div className="text-center px-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              あなたの体験を共有しませんか？
            </h2>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              足跡メモアプリで記録した体験を公開して、他の団体の参考にしてもらいましょう。
              施設の情報、注意点、おすすめポイントなど、実際に訪れた人だからこそわかる情報が役立ちます。
            </p>
            <a
              href="https://ashiato-memo-web--ashiatomemoproject.asia-east1.hosted.app/ja/memos"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full transition-colors"
            >
              足跡メモで記録する
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          </div>
        </section>

        {/* 特徴セクション */}
        <section className="py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            みんなでいこ〜よの特徴
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📝</span>
              </div>
              <h3 className="font-bold text-lg mb-2">実体験レポート</h3>
              <p className="text-gray-600 text-sm">
                実際に訪れた人の生の声。公式サイトではわからない情報が満載です。
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">👥</span>
              </div>
              <h3 className="font-bold text-lg mb-2">団体目線の情報</h3>
              <p className="text-gray-600 text-sm">
                団体受付の有無、駐車場情報、トイレの数など、引率者が知りたい情報を網羅。
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🔍</span>
              </div>
              <h3 className="font-bold text-lg mb-2">かんたん検索</h3>
              <p className="text-gray-600 text-sm">
                エリア、カテゴリ、キーワードで素早く検索。目的に合ったスポットが見つかります。
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
