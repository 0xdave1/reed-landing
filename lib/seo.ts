import type {Metadata} from 'next';
import {SITE_NAME, SITE_URL} from '@/lib/site';

const OG_IMAGE_ALT =
  'REED — the Android teleprompter. Your words. Your camera. Your flow. Coming soon to Google Play.';

export function pageMetadata({
  title,
  description,
  path,
  socialTitle,
}: {
  title: string;
  description: string;
  path: string;
  socialTitle?: string;
}): Metadata {
  const fullSocialTitle = socialTitle ?? `${title} · ${SITE_NAME}`;

  return {
    title,
    description,
    alternates: {canonical: path},
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: path,
      siteName: SITE_NAME,
      title: fullSocialTitle,
      description,
      images: [{url: '/og.png', width: 1200, height: 630, alt: OG_IMAGE_ALT}],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullSocialTitle,
      description,
      images: ['/og.png'],
    },
  };
}

export function absoluteUrl(path: string) {
  return `${SITE_URL}${path === '/' ? '' : path}`;
}
