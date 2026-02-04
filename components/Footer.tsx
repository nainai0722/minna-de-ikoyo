import Link from 'next/link';
import { REGIONS, CATEGORIES } from '@/types';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🚶‍♂️</span>
              <div>
                <h2 className="text-xl font-bold text-orange-400">みんなでいこ〜よ</h2>
                <p className="text-xs text-gray-400">団体向けおでかけ情報</p>
              </div>
            </Link>
            <p className="text-sm text-gray-400">
              団体・グループでのおでかけに役立つ情報を共有するサイトです。
              実際に訪れた人の声をもとに、より良いおでかけを計画しましょう。
            </p>
          </div>

          {/* Area Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">エリアから探す</h3>
            <ul className="space-y-2">
              {REGIONS.map((region) => (
                <li key={region.name}>
                  <Link
                    href={`/area/${encodeURIComponent(region.name)}`}
                    className="text-gray-400 hover:text-orange-400 text-sm"
                  >
                    {region.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Category Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">カテゴリから探す</h3>
            <ul className="space-y-2">
              {CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/category/${category.id}`}
                    className="text-gray-400 hover:text-orange-400 text-sm flex items-center gap-2"
                  >
                    <span>{category.icon}</span>
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">サイトについて</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-400 hover:text-orange-400 text-sm">
                  みんなでいこ〜よとは
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-400 hover:text-orange-400 text-sm">
                  利用規約
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-400 hover:text-orange-400 text-sm">
                  プライバシーポリシー
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-orange-400 text-sm">
                  お問い合わせ
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-400">
              &copy; {new Date().getFullYear()} みんなでいこ〜よ All Rights Reserved.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-400">
                Powered by 足跡メモ
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
