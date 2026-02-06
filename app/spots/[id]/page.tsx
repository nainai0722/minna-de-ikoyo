import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getSpotById } from '@/lib/firestore';
import type { Metadata } from 'next';

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const spot = await getSpotById(id);

  if (!spot) {
    return {
      title: 'スポットが見つかりません',
    };
  }

  const overview = spot.blocks.find((b) => b.type === 'text' && b.text)?.text?.slice(0, 120);

  return {
    title: spot.title,
    description: overview || `${spot.title}の体験レポート`,
    openGraph: {
      title: spot.title,
      description: overview || `${spot.title}の体験レポート`,
    },
  };
}

export default async function SpotDetailPage({ params }: Props) {
  const { id } = await params;
  const spot = await getSpotById(id);

  if (!spot) {
    notFound();
  }

  // 画像を収集
  const allImages: string[] = [];
  spot.blocks.forEach((block) => {
    if (block.imageUrl) allImages.push(block.imageUrl);
    if (block.images) allImages.push(...block.images);
  });

  // タグを収集
  const allTags = [...new Set(spot.blocks.flatMap((block) => block.tags))];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-orange-500">
          ホーム
        </Link>
        <span>/</span>
        <Link href="/spots" className="hover:text-orange-500">
          スポット
        </Link>
        {spot.prefecture && (
          <>
            <span>/</span>
            <Link
              href={`/area/${encodeURIComponent(spot.prefecture)}`}
              className="hover:text-orange-500"
            >
              {spot.prefecture}
            </Link>
          </>
        )}
        <span>/</span>
        <span className="text-gray-700">{spot.title}</span>
      </nav>

      {/* Header */}
      <header className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{spot.title}</h1>
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
          {spot.prefecture && (
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              {spot.prefecture}
              {spot.district && ` ${spot.district}`}
            </span>
          )}
          {spot.userName && (
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              {spot.userName}
            </span>
          )}
          <span className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            {spot.createdAt.toLocaleDateString('ja-JP', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </span>
        </div>
      </header>

      {/* Main Image Gallery */}
      {allImages.length > 0 && (
        <div className="mb-8">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {allImages.slice(0, 6).map((url, index) => (
              <div
                key={index}
                className={`relative aspect-[4/3] rounded-lg overflow-hidden ${
                  index === 0 ? 'col-span-2 row-span-2' : ''
                }`}
              >
                <Image src={url} alt={`画像 ${index + 1}`} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tags */}
      {allTags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-8">
          {allTags.map((tag, index) => (
            <span
              key={index}
              className="bg-orange-50 text-orange-600 px-3 py-1 rounded-full text-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Content Blocks */}
      <div className="space-y-8">
        {spot.blocks
          .filter((block) => block.type === 'text' && block.text)
          .map((block) => (
            <section key={block.id} className="bg-white rounded-xl p-6 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-orange-500 rounded-full"></span>
                {block.categoryName}
              </h2>
              <div className="prose prose-gray max-w-none">
                <p className="whitespace-pre-wrap text-gray-700">{block.text}</p>
              </div>
              {block.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-4 pt-4 border-t">
                  {block.tags.map((tag, index) => (
                    <span key={index} className="text-xs text-gray-500">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </section>
          ))}
      </div>

      {/* CTA */}
      <div className="mt-12 bg-gradient-to-r from-orange-100 to-yellow-100 rounded-2xl p-8 text-center">
        <h3 className="text-xl font-bold text-gray-900 mb-4">
          この情報は参考になりましたか？
        </h3>
        <p className="text-gray-600 mb-6">
          あなたも足跡メモで体験を記録して、みんなに共有しませんか？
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

      {/* Back link */}
      <div className="mt-8 text-center">
        <Link
          href="/spots"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-orange-500"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          スポット一覧に戻る
        </Link>
      </div>
    </div>
  );
}
