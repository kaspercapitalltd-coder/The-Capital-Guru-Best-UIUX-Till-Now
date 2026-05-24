import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import { LoadingScreen } from '@/components/loading-screen';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'The Capital Guru | India\'s Premium Trading Intelligence Platform',
  description: 'High-conviction NSE & BSE trading intelligence built for disciplined Indian traders. Execute with precision, manage risk, and trade with confidence.',
  keywords: 'NSE F&O signals, BankNifty trading signals, Indian options trading signals, premium trading community India, Nifty option calls, The Capital Guru',
  icons: {
    icon: [
      { url: 'https://i.ibb.co/XZ07nb5d/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: 'https://i.ibb.co/Y7DpKPGW/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: 'https://i.ibb.co/TMp9Bdkj/favicon.jpg', sizes: 'any' }
    ],
    apple: [
      { url: 'https://i.ibb.co/v6MKttDd/apple-touch-icon.png' }
    ],
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://thecapitalguru.net',
    title: 'The Capital Guru | India\'s Premium Trading Intelligence Platform',
    description: 'A Structured Trading Intelligence System for disciplined Indian traders.',
    siteName: 'The Capital Guru',
    images: [{
      url: 'https://i.ibb.co/vxz7vRHn/OG-IMAGE.png',
      width: 1200,
      height: 630,
      alt: 'The Capital Guru Open Graph Image'
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Capital Guru',
    description: 'India\'s Premium Trading Intelligence Platform',
    images: ['https://i.ibb.co/vxz7vRHn/OG-IMAGE.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-[#020202] text-brand-white antialiased selection:bg-brand-gold/30 selection:text-brand-gold" suppressHydrationWarning>
        <LoadingScreen />
        <div className="flex min-h-screen flex-col overflow-hidden">
          {children}
        </div>
      </body>
    </html>
  );
}
