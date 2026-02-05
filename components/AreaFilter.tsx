'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useCallback } from 'react';
import { CATEGORIES } from '@/types';

interface AreaFilterProps {
  regionName: string;
  prefectures: string[];
  selectedPrefectures: string[];
}

export default function AreaFilter({
  regionName,
  prefectures,
  selectedPrefectures,
}: AreaFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isExpanded, setIsExpanded] = useState(true);
  const [isCategoryExpanded, setIsCategoryExpanded] = useState(true);

  const handlePrefectureChange = useCallback(
    (prefecture: string, checked: boolean) => {
      const params = new URLSearchParams(searchParams.toString());
      const currentPrefs = params.getAll('pref');

      if (checked) {
        // 追加
        if (!currentPrefs.includes(prefecture)) {
          params.append('pref', prefecture);
        }
      } else {
        // 削除
        params.delete('pref');
        currentPrefs
          .filter((p) => p !== prefecture)
          .forEach((p) => params.append('pref', p));
      }

      router.push(`/area/${encodeURIComponent(regionName)}?${params.toString()}`);
    },
    [router, searchParams, regionName]
  );

  const handleSelectAll = useCallback(() => {
    const params = new URLSearchParams();
    prefectures.forEach((p) => params.append('pref', p));
    router.push(`/area/${encodeURIComponent(regionName)}?${params.toString()}`);
  }, [router, prefectures, regionName]);

  const handleClearAll = useCallback(() => {
    router.push(`/area/${encodeURIComponent(regionName)}`);
  }, [router, regionName]);

  const allSelected =
    selectedPrefectures.length === prefectures.length ||
    selectedPrefectures.length === 0;

  return (
    <div className="bg-white rounded-xl shadow-sm sticky top-24">
      {/* 都道府県フィルター */}
      <div className="border-b">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-between p-4 text-left"
        >
          <h2 className="font-bold text-gray-900">都道府県で絞り込む</h2>
          <svg
            className={`w-5 h-5 text-gray-500 transition-transform ${
              isExpanded ? 'rotate-180' : ''
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        {isExpanded && (
          <div className="px-4 pb-4">
            {/* 全選択/解除ボタン */}
            <div className="flex gap-2 mb-3">
              <button
                onClick={handleClearAll}
                className={`text-xs px-3 py-1 rounded-full transition-colors ${
                  allSelected
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                すべて
              </button>
              <button
                onClick={handleSelectAll}
                className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200"
              >
                個別選択
              </button>
            </div>

            {/* 都道府県チェックボックス */}
            <div className="space-y-2">
              {prefectures.map((pref) => {
                const isChecked =
                  selectedPrefectures.length === 0 ||
                  selectedPrefectures.includes(pref);
                const isIndividualSelection = selectedPrefectures.length > 0;

                return (
                  <label
                    key={pref}
                    className="flex items-center gap-3 py-1 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      checked={isIndividualSelection ? isChecked : false}
                      onChange={(e) => handlePrefectureChange(pref, e.target.checked)}
                      className="w-4 h-4 rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                    />
                    <span className="text-gray-700 group-hover:text-orange-500 transition-colors">
                      {pref}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* カテゴリフィルター */}
      <div className="border-b">
        <button
          onClick={() => setIsCategoryExpanded(!isCategoryExpanded)}
          className="w-full flex items-center justify-between p-4 text-left"
        >
          <h2 className="font-bold text-gray-900">カテゴリで絞り込む</h2>
          <svg
            className={`w-5 h-5 text-gray-500 transition-transform ${
              isCategoryExpanded ? 'rotate-180' : ''
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        {isCategoryExpanded && (
          <div className="px-4 pb-4">
            <div className="space-y-2">
              {CATEGORIES.map((category) => (
                <label
                  key={category.id}
                  className="flex items-center gap-3 py-1 cursor-pointer group"
                >
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                  />
                  <span className="text-lg">{category.icon}</span>
                  <span className="text-gray-700 group-hover:text-orange-500 transition-colors">
                    {category.name}
                  </span>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 条件タグ */}
      <div className="p-4">
        <h2 className="font-bold text-gray-900 mb-3">こだわり条件</h2>
        <div className="flex flex-wrap gap-2">
          {[
            '駐車場あり',
            'トイレ情報あり',
            '団体対応',
            '雨でもOK',
            '無料',
            'バリアフリー',
          ].map((tag) => (
            <button
              key={tag}
              className="text-xs px-3 py-1.5 rounded-full border border-gray-200 text-gray-600 hover:border-orange-500 hover:text-orange-500 transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* リセットボタン */}
      <div className="p-4 border-t">
        <button
          onClick={handleClearAll}
          className="w-full py-2 text-center text-gray-600 hover:text-orange-500 text-sm"
        >
          条件をリセット
        </button>
      </div>
    </div>
  );
}
