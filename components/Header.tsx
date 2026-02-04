'use client';

import Link from 'next/link';
import { useState } from 'react';
import { REGIONS } from '@/types';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isRegionOpen, setIsRegionOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top bar */}
      <div className="bg-orange-500 text-white text-xs py-1">
        <div className="max-w-7xl mx-auto px-4 flex justify-end gap-4">
          <span>団体・グループ向けおでかけ情報サイト</span>
        </div>
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🚶‍♂️</span>
            <div>
              <h1 className="text-xl font-bold text-orange-500">みんなでいこ〜よ</h1>
              <p className="text-[10px] text-gray-500">団体向けおでかけ情報</p>
            </div>
          </Link>

          {/* Search bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <form action="/search" className="w-full">
              <div className="relative">
                <input
                  type="text"
                  name="q"
                  placeholder="スポット・イベントを検索"
                  className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-full focus:outline-none focus:border-orange-500"
                />
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-orange-500"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </div>
            </form>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/spots" className="text-gray-700 hover:text-orange-500 font-medium">
              スポット
            </Link>
            <div className="relative">
              <button
                onClick={() => setIsRegionOpen(!isRegionOpen)}
                className="text-gray-700 hover:text-orange-500 font-medium flex items-center gap-1"
              >
                エリア
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {isRegionOpen && (
                <div className="absolute top-full left-0 mt-2 bg-white border rounded-lg shadow-lg py-2 min-w-[200px]">
                  {REGIONS.map((region) => (
                    <Link
                      key={region.name}
                      href={`/area/${encodeURIComponent(region.name)}`}
                      className="block px-4 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-500"
                      onClick={() => setIsRegionOpen(false)}
                    >
                      {region.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link href="/ranking" className="text-gray-700 hover:text-orange-500 font-medium">
              ランキング
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-600"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-3">
          <form action="/search">
            <div className="relative">
              <input
                type="text"
                name="q"
                placeholder="スポット・イベントを検索"
                className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-full focus:outline-none focus:border-orange-500"
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-white">
          <nav className="max-w-7xl mx-auto px-4 py-4 space-y-3">
            <Link
              href="/spots"
              className="block py-2 text-gray-700 hover:text-orange-500 font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              スポット一覧
            </Link>
            <div className="py-2">
              <p className="text-sm text-gray-500 mb-2">エリアから探す</p>
              <div className="grid grid-cols-2 gap-2">
                {REGIONS.map((region) => (
                  <Link
                    key={region.name}
                    href={`/area/${encodeURIComponent(region.name)}`}
                    className="text-gray-700 hover:text-orange-500"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {region.name}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href="/ranking"
              className="block py-2 text-gray-700 hover:text-orange-500 font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              ランキング
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
