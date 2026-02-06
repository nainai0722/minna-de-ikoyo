import { notFound } from 'next/navigation';
import Link from 'next/link';
import { REGIONS, Spot } from '@/types';
import { getSpotsByPrefectures } from '@/lib/firestore';
import SpotCard from '@/components/SpotCard';
import AreaFilter from '@/components/AreaFilter';
import type { Metadata } from 'next';

type Props = {
  params: Promise<{ region: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { region } = await params;
  const regionName = decodeURIComponent(region);
  const regionData = REGIONS.find((r) => r.name === regionName);

  if (!regionData) {
    return { title: 'エリアが見つかりません' };
  }

  return {
    title: `${regionName}のおでかけスポット`,
    description: `${regionName}エリア（${regionData.prefectures.join('、')}）の団体・グループ向けおでかけスポット一覧。実際に訪れた人の体験レポートを参考に計画を立てましょう。`,
  };
}

export default async function AreaPage({ params, searchParams }: Props) {
  const { region } = await params;
  const searchParamsResolved = await searchParams;
  const regionName = decodeURIComponent(region);
  const regionData = REGIONS.find((r) => r.name === regionName);

  if (!regionData) {
    notFound();
  }

  // 選択された都道府県を取得（なければ全都道府県）
  const selectedPrefectures = searchParamsResolved.pref
    ? Array.isArray(searchParamsResolved.pref)
      ? searchParamsResolved.pref
      : [searchParamsResolved.pref]
    : regionData.prefectures;

  // スポットを取得
  let spots: Spot[] = [];
  try {
    spots = await getSpotsByPrefectures(selectedPrefectures as string[], 50);
  } catch (e) {
    console.error('Failed to fetch spots:', e);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ヘッダー */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          {/* パンくず */}
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-orange-500">
              ホーム
            </Link>
            <span>/</span>
            <span className="text-gray-900">{regionName}</span>
          </nav>

          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            {regionName}のおでかけスポット
          </h1>
          <p className="text-gray-600 mt-2">
            {regionData.prefectures.join('・')}の団体向けおでかけ情報
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* サイドバー - 絞り込み */}
          <aside className="lg:w-72 flex-shrink-0">
            <AreaFilter
              regionName={regionName}
              prefectures={regionData.prefectures as string[]}
              selectedPrefectures={selectedPrefectures as string[]}
            />
          </aside>

          {/* メインコンテンツ */}
          <main className="flex-1">
            {/* 検索結果ヘッダー */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-600">
                <span className="font-bold text-orange-500">{spots.length}</span> 件のスポット
              </p>
              <div className="flex items-center gap-2">
                <label className="text-sm text-gray-600">並び替え:</label>
                <select className="border rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-orange-500">
                  <option value="newest">新着順</option>
                  <option value="popular">人気順</option>
                </select>
              </div>
            </div>

            {/* スポット一覧 */}
            {spots.length === 0 ? (
              <div className="bg-white rounded-xl p-12 text-center">
                <div className="text-6xl mb-4">🔍</div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  スポットが見つかりませんでした
                </h2>
                <p className="text-gray-600 mb-6">
                  選択した条件に一致するスポットがありません。
                  <br />
                  条件を変更するか、足跡メモで最初のスポットを投稿してください。
                </p>
                <a
                  href="https://ashiato-memo-web--ashiatomemoproject.asia-east1.hosted.app/ja/memos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-full transition-colors"
                >
                  足跡メモで投稿する
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </a>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {spots.map((spot) => (
                  <SpotCard key={spot.id} spot={spot} />
                ))}
              </div>
            )}

            {/* CTA */}
            {spots.length > 0 && (
              <div className="mt-12 bg-gradient-to-r from-orange-100 to-yellow-100 rounded-2xl p-8 text-center">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {regionName}の体験を共有しませんか？
                </h3>
                <p className="text-gray-600 mb-4">
                  足跡メモで記録した体験を公開して、他の団体の参考にしてもらいましょう。
                </p>
                <a
                  href="https://ashiato-memo-web--ashiatomemoproject.asia-east1.hosted.app/ja/memos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-full transition-colors"
                >
                  足跡メモで記録する
                </a>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
