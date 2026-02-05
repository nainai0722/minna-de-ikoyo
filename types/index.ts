// Data types for Minna de Ikoyo (compatible with AshiatoMemo)

export interface MemoBlock {
  id: string;
  type: 'text' | 'image';
  text?: string;
  imageUrl?: string;
  caption?: string;
  images?: string[];
  categoryName: string;
  tags: string[];
  order: number;
}

export interface Spot {
  id: string;
  userId: string;
  userName?: string;
  title: string;
  blocks: MemoBlock[];
  isPublic?: boolean;
  prefecture?: string;
  district?: string;
  createdAt: Date;
  updatedAt?: Date;
}

export const PREFECTURES = [
  '北海道',
  '青森県', '岩手県', '宮城県', '秋田県', '山形県', '福島県',
  '茨城県', '栃木県', '群馬県', '埼玉県', '千葉県', '東京都', '神奈川県',
  '新潟県', '富山県', '石川県', '福井県', '山梨県', '長野県',
  '岐阜県', '静岡県', '愛知県', '三重県',
  '滋賀県', '京都府', '大阪府', '兵庫県', '奈良県', '和歌山県',
  '鳥取県', '島根県', '岡山県', '広島県', '山口県',
  '徳島県', '香川県', '愛媛県', '高知県',
  '福岡県', '佐賀県', '長崎県', '熊本県', '大分県', '宮崎県', '鹿児島県', '沖縄県',
] as const;

export type Prefecture = typeof PREFECTURES[number];

export const REGIONS: { name: string; prefectures: Prefecture[] }[] = [
  { name: '北海道', prefectures: ['北海道'] },
  { name: '東北', prefectures: ['青森県', '岩手県', '宮城県', '秋田県', '山形県', '福島県'] },
  { name: '関東', prefectures: ['茨城県', '栃木県', '群馬県', '埼玉県', '千葉県', '東京都', '神奈川県'] },
  { name: '中部', prefectures: ['新潟県', '富山県', '石川県', '福井県', '山梨県', '長野県', '岐阜県', '静岡県', '愛知県'] },
  { name: '関西', prefectures: ['三重県', '滋賀県', '京都府', '大阪府', '兵庫県', '奈良県', '和歌山県'] },
  { name: '中国', prefectures: ['鳥取県', '島根県', '岡山県', '広島県', '山口県'] },
  { name: '四国', prefectures: ['徳島県', '香川県', '愛媛県', '高知県'] },
  { name: '九州・沖縄', prefectures: ['福岡県', '佐賀県', '長崎県', '熊本県', '大分県', '宮崎県', '鹿児島県', '沖縄県'] },
];

// 地域名から都道府県リストを取得
export function getPrefecturesByRegion(regionName: string): Prefecture[] {
  const region = REGIONS.find((r) => r.name === regionName);
  return region?.prefectures || [];
}

export const CATEGORIES = [
  { id: 'facility', name: '施設', icon: '🏛️' },
  { id: 'park', name: '公園', icon: '🌳' },
  { id: 'museum', name: '博物館・美術館', icon: '🖼️' },
  { id: 'outdoor', name: 'アウトドア', icon: '🏕️' },
  { id: 'event', name: 'イベント', icon: '🎉' },
  { id: 'activity', name: '体験活動', icon: '🎨' },
] as const;

export type Category = typeof CATEGORIES[number];
