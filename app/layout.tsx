import type {Metadata, Viewport} from 'next';
import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import './globals.css';

const description =
  'REED is the Android teleprompter that glides your script beside the camera lens. Look up, stay in flow, and get the take in one. Coming soon to Google Play; the App Store version is not yet released.';

export const metadata: Metadata = {
  metadataBase: new URL('https://reed.app'),
  title: {
    default: 'REED — The Android teleprompter',
    template: '%s · REED',
  },
  description,
  applicationName: 'REED',
  keywords: [
    'REED',
    'teleprompter',
    'Android teleprompter',
    'teleprompter app',
    'read while recording',
    'on-camera script',
    'video creator tools',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'REED',
    title: 'REED — Never memorise another line.',
    description:
      'The Android teleprompter that keeps your script beside the camera lens. Coming soon to Google Play; App Store not yet released.',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'REED — the Android teleprompter. Never memorise another line. Coming soon to Google Play; App Store not yet released.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'REED — Never memorise another line.',
    description:
      'The Android teleprompter that keeps your script beside the camera lens. Coming soon to Google Play.',
    images: ['/og.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  appleWebApp: {
    title: 'REED',
    capable: true,
    statusBarStyle: 'default',
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f7f8f4',
  colorScheme: 'light',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-paper">
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-forest focus:px-4 focus:py-3 focus:text-sm focus:font-bold focus:text-paper"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
