import type { Metadata, Viewport } from 'next';
import { Bodoni_Moda, Geist, Geist_Mono } from 'next/font/google';
import 'lenis/dist/lenis.css';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { MotionProviders } from "@/components/motion/providers";

const display = Bodoni_Moda({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-display',
  display: 'swap',
});
const sans = Geist({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://jomellapides.visibleclinic.com'),
  title: 'Lapides Eye Care | Dr. Jomel G. Lapides, MD, DPBO',
  description: 'Comprehensive ophthalmology services in the Philippines, specializing in laser and cataract surgery. Book an appointment with Dr. Jomel G. Lapides.',
  keywords: ['ophthalmologist', 'eye doctor', 'cataract surgery', 'laser eye surgery', 'Jomel Lapides', 'eye care Philippines', 'eye clinic', 'Maxicare ophthalmologist'],
  authors: [{ name: 'Dr. Jomel G. Lapides' }],
  openGraph: {
    title: 'Lapides Eye Care | Dr. Jomel G. Lapides, MD, DPBO',
    description: 'Expert eye care, from consultations to advanced laser and cataract surgery. Trust your vision to a board-certified ophthalmologist.',
    siteName: 'Lapides Eye Care',
    images: ['/jomellapides-operating-blue.jpeg'],
    locale: 'en_PH',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lapides Eye Care | Dr. Jomel G. Lapides, MD, DPBO',
    description: 'Expert eye care, from consultations to advanced laser and cataract surgery. Trust your vision to a board-certified ophthalmologist.',
    images: ['/jomellapides-operating-blue.jpeg'],
  },
};

export const viewport: Viewport = {
  themeColor: '#F7FAFE',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="font-body antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-signal focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        <MotionProviders>{children}</MotionProviders>
        <Toaster />
      </body>
    </html>
  );
}
