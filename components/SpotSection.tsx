import Link from 'next/link';
import SpotCard from './SpotCard';
import { Spot } from '@/types';

interface SpotSectionProps {
  title: string;
  spots: Spot[];
  showRank?: boolean;
  moreLink?: string;
  moreLinkText?: string;
}

export default function SpotSection({
  title,
  spots,
  showRank = false,
  moreLink,
  moreLinkText = 'もっと見る',
}: SpotSectionProps) {
  if (spots.length === 0) {
    return null;
  }

  return (
    <section className="py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-gray-900">{title}</h2>
        {moreLink && (
          <Link
            href={moreLink}
            className="text-orange-500 hover:text-orange-600 font-medium text-sm flex items-center gap-1"
          >
            {moreLinkText}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {spots.map((spot, index) => (
          <SpotCard key={spot.id} spot={spot} rank={showRank ? index + 1 : undefined} />
        ))}
      </div>
    </section>
  );
}
