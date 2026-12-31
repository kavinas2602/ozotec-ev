import { Suspense } from 'react';
import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/shell/Navbar';
import Footer from '@/components/shell/Footer';
import { getVehicles } from '@/lib/vehicles';
import { ThemeProvider } from '@/components/shared/ThemeProvider';
import PageLoader from '@/components/shared/PageLoader';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'Ozotec EV | Electric Two-Wheelers Made in India',
  description:
    'Innovation to Serve Society. Explore Ozotec electric scooters and mopeds.',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const vehicles = await getVehicles();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} overflow-x-clip`}
    >
      <body
        className={`${plusJakartaSans.className} min-h-screen flex flex-col bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-50 antialiased overflow-x-clip`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <PageLoader />
          <Suspense fallback={<div className="h-16 w-full" />}>
            <Navbar vehicles={vehicles} />
          </Suspense>
          <main className="flex-1 min-w-0 w-full">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}