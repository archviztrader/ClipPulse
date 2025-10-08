import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ClipPulse - Create Scroll-Stopping Shorts in 2 Minutes',
  description: 'Generate copyright-free videos from any link. Create viral content in minutes with our AI-powered video generator.',
  keywords: 'video generator, copyright free videos, short videos, AI video creation, viral content',
  authors: [{ name: 'ClipPulse Team' }],
  openGraph: {
    title: 'ClipPulse - Create Scroll-Stopping Shorts in 2 Minutes',
    description: 'Generate copyright-free videos from any link. Create viral content in minutes.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ClipPulse - Create Scroll-Stopping Shorts in 2 Minutes',
    description: 'Generate copyright-free videos from any link. Create viral content in minutes.',
  },
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#4f46e5',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        {children}
      </body>
    </html>
  );
}