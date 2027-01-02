import type { Metadata } from 'next';
import { ClosingSection } from '@/components/closing-section';
import { FeaturesSection } from '@/components/features-section';
import { Hero } from '@/components/hero';
import { LaunchBar } from '@/components/launch-bar';
import { OverlaySection } from '@/components/overlay-section';
import { PricingSection } from '@/components/pricing-section';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { StorySection } from '@/components/story-section';
import { StudioDemoSection } from '@/components/studio-demo-section';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'REED — Your words. Your camera. Your flow.',
  description:
    'REED is the Android teleprompter built around three moves — prepare, position, perform. Manage scripts, control the scroll, float above your camera app and record with confidence. Coming soon to Google Play.',
  path: '/',
  socialTitle: 'REED — Your words. Your camera. Your flow.',
});

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <LaunchBar />
        <FeaturesSection />
        <StorySection />
        <StudioDemoSection />
        <OverlaySection />
        <PricingSection />
        <ClosingSection />
      </main>
      <SiteFooter />
    </>
  );
}
