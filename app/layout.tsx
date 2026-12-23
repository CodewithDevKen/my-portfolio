import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' });

export const metadata: Metadata = {
  metadataBase: new URL('https://my-portfolio-zeta-six-16.vercel.app'),
  title: 'Kenji Mendoza, Technical Support Engineer',
  description: 'I find out why software breaks, fix it, and explain it clearly.',
  openGraph: { type: 'website', url: '/' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable} data-scroll-behavior="smooth">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
