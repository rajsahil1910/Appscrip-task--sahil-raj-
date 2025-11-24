import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Appscrip PLP Demo | Discover Modern Accessories',
  description:
    'Responsive, SEO-ready product listing page inspired by the Appscrip design task. Browse curated accessories with server-rendered data.',
  metadataBase: new URL('https://appscrip-task-demo.example.com'),
  openGraph: {
    title: 'Appscrip PLP Demo',
    description:
      'A modern, responsive product listing experience powered by Next.js and Fakestore API.',
    url: 'https://appscrip-task-demo.example.com',
    siteName: 'Appscrip Task Demo',
    images: [
      {
        url: 'https://appscrip-task-demo.example.com/og-cover.png',
        width: 1200,
        height: 630,
        alt: 'Appscrip PLP preview',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Appscrip PLP Demo',
    description: 'Server-rendered PLP built with Next.js 16.',
  },
  alternates: {
    canonical: 'https://appscrip-task-demo.example.com',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.variable}>{children}</body>
    </html>
  );
}
