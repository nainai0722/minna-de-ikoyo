import Link from 'next/link';
import { CATEGORIES } from '@/types';

export default function CategoryBanner() {
  return (
    <section className="py-8 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 text-center">
          カテゴリから探す
        </h2>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              href={`/category/${category.id}`}
              className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow group"
            >
              <span className="text-3xl md:text-4xl group-hover:scale-110 transition-transform">
                {category.icon}
              </span>
              <span className="text-sm font-medium text-gray-700 group-hover:text-orange-500 transition-colors">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
