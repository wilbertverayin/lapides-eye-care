import type { Metadata, Viewport } from 'next';
import { Geist, Manrope } from 'next/font/google';
import 'lenis/dist/lenis.css';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { MotionProviders } from "@/components/motion/providers";
import { siteUrl } from "@/lib/site";
import { physicianJsonLd } from "@/lib/structured-data";

const display = Manrope({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const sans = Geist({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });

const title = 'Dr. Jomel G. Lapides, MD, DPBO | Ophthalmologist in Metro Manila';
const shareDescription =
  'Board-certified ophthalmologist for eye exams, cataract and laser surgery. Clinics in Ermita, SM MOA and Maxicare branches. Call 0963 080 3269.';
const shareImage = {
  url: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'Dr. Jomel G. Lapides, MD, DPBO, board-certified ophthalmologist in Metro Manila',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description:
    'Dr. Jomel G. Lapides is a board-certified ophthalmologist in Metro Manila for eye exams, cataract and laser surgery, at PERC Ermita, Ideal Vision Center SM MOA and Maxicare clinics. Book by phone or email.',
  keywords: ['ophthalmologist', 'eye doctor', 'cataract surgery', 'laser eye surgery', 'Jomel Lapides', 'eye care Philippines', 'eye clinic', 'Maxicare ophthalmologist'],
  authors: [{ name: 'Dr. Jomel G. Lapides' }],
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description: shareDescription,
    url: '/',
    siteName: 'Lapides Eye Care',
    images: [shareImage],
    locale: 'en_PH',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: shareDescription,
    images: [shareImage],
  },
};

export const viewport: Viewport = {
  themeColor: '#F6F9FE',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="font-body antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(physicianJsonLd()).replace(/</g, "\\u003c") }}
        />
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
