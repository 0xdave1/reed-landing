import {ClosingSection} from '@/components/closing-section';
import {Hero} from '@/components/hero';
import {LaunchBar} from '@/components/launch-bar';
import {OverlaySection} from '@/components/overlay-section';
import {SiteFooter} from '@/components/site-footer';
import {SiteHeader} from '@/components/site-header';
import {StorySection} from '@/components/story-section';
import {StudioDemoSection} from '@/components/studio-demo-section';

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <LaunchBar />
        <StorySection />
        <StudioDemoSection />
        <OverlaySection />
        <ClosingSection />
      </main>
      <SiteFooter />
    </>
  );
}
