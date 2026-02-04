import type { Metadata, Viewport } from 'next';
import { Noto_Sans_JP } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  variable: '--font-noto-sans-jp',
  display: 'swap',
});

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://minna-de-ikoyo.web.app';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'みんなでいこ〜よ - 団体向けおでかけ情報サイト',
    template: '%s | みんなでいこ〜よ',
  },
  description:
    'みんなでいこ〜よは、団体・グループでのおでかけに役立つ情報を共有するサイトです。実際に訪れた人の体験レポートをもとに、より良いおでかけを計画しましょう。',
  keywords: [
    '団体',
    'グループ',
    'おでかけ',
    '遠足',
    '校外学習',
    '社会見学',
    '施設',
    'レビュー',
    '体験',
    '引率',
    '下見',
    'ボーイスカウト',
    'ガールスカウト',
    '子ども会',
  ],
  authors: [{ name: 'みんなでいこ〜よ' }],
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    url: baseUrl,
    siteName: 'みんなでいこ〜よ',
    title: 'みんなでいこ〜よ - 団体向けおでかけ情報サイト',
    description:
      '団体・グループでのおでかけに役立つ情報を共有。実体験レポートで、より良いおでかけを計画しましょう。',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'みんなでいこ〜よ - 団体向けおでかけ情報サイト',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'みんなでいこ〜よ - 団体向けおでかけ情報サイト',
    description: '団体・グループでのおでかけに役立つ情報を共有。',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f97316',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${notoSansJP.variable} font-sans antialiased bg-gray-50`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
