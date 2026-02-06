import SpotCard from '@/components/SpotCard';
import { getPublicSpots } from '@/lib/firestore';
import { PREFECTURES } from '@/types';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'スポット一覧',
  description: '団体・グループ向けのおでかけスポット一覧。実際に訪れた人の体験レポートを参考に、計画を立てましょう。',
};

export default async function SpotsPage() {
  const spots = await getPublicSpots(20);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">スポット一覧</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <aside className="lg:w-64 flex-shrink-0">
          <div className="bg-white rounded-xl p-6 shadow-sm sticky top-24">
            <h2 className="font-bold text-gray-900 mb-4">エリアで絞り込む</h2>
            <ul className="space-y-2 max-h-96 overflow-y-auto">
              {PREFECTURES.map((pref) => (
                <li key={pref}>
                  <Link
                    href={`/area/${encodeURIComponent(pref)}`}
                    className="text-sm text-gray-600 hover:text-orange-500"
                  >
                    {pref}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1">
          {spots.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl">
              <p className="text-gray-500 mb-4">まだスポットがありません</p>
              <a
                href="https://ashiato-memo-web--ashiatomemoproject.asia-east1.hosted.app/ja/memos"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-600"
              >
                足跡メモで最初のスポットを投稿する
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
        </main>
      </div>
    </div>
  );
}
