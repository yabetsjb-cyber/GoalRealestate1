import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Suspense } from 'react';
import './globals.css';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import Footer from '@/components/Footer';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Goal Marketing and Property Management | Premium Properties in Addis Ababa',
  description: 'Find your dream home with Goal Marketing & Property Management. We specialize in luxury apartments, villas, and commercial properties in Addis Ababa. "We Don\'t Sell What We Don\'t Believe In!"',
  keywords: ['Real Estate Addis Ababa', 'Addis Ababa Properties', 'Luxury Homes Ethiopia', 'Goal Marketing', 'Property Management Ethiopia'],
  authors: [{ name: 'Goal Marketing' }],
  robots: 'index, follow',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans`}>
        <Navbar />
        <div className="flex">
          <Suspense fallback={null}>
            <Sidebar />
          </Suspense>
          <main className="min-h-screen pt-20 bg-background flex-1">
            {children}
          </main>
        </div>
        <Footer />
      </body>
    </html>
  );
}
