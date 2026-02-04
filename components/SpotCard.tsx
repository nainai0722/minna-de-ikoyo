import Link from 'next/link';
import Image from 'next/image';
import { Spot } from '@/types';

interface SpotCardProps {
  spot: Spot;
  rank?: number;
}

export default function SpotCard({ spot, rank }: SpotCardProps) {
  // 最初の画像を取得
  const firstImage = spot.blocks.find((block) => block.imageUrl || (block.images && block.images.length > 0));
  const imageUrl = firstImage?.imageUrl || firstImage?.images?.[0];

  // タグを収集
  const allTags = spot.blocks.flatMap((block) => block.tags).slice(0, 3);

  // 概要テキストを取得
  const overviewBlock = spot.blocks.find(
    (block) => block.type === 'text' && block.text && block.text.length > 0
  );
  const overview = overviewBlock?.text?.slice(0, 80) || '';

  return (
    <Link href={`/spots/${spot.id}`} className="block group">
      <article className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
        {/* Image */}
        <div className="relative aspect-[4/3] bg-gray-100">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={spot.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-gray-400">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          )}

          {/* Rank badge */}
          {rank && (
            <div className="absolute top-2 left-2 w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
              {rank}
            </div>
          )}

          {/* Prefecture badge */}
          {spot.prefecture && (
            <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium text-gray-700">
              {spot.prefecture}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-bold text-gray-900 group-hover:text-orange-500 transition-colors line-clamp-2 mb-2">
            {spot.title}
          </h3>

          {overview && (
            <p className="text-sm text-gray-600 line-clamp-2 mb-3">{overview}...</p>
          )}

          {/* Tags */}
          {allTags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {allTags.map((tag, index) => (
                <span
                  key={index}
                  className="text-xs bg-orange-50 text-orange-600 px-2 py-0.5 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Author & Date */}
          <div className="mt-3 pt-3 border-t flex items-center justify-between text-xs text-gray-500">
            {spot.userName && <span>by {spot.userName}</span>}
            <span>
              {spot.createdAt.toLocaleDateString('ja-JP', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
