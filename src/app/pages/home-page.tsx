import { HeroSection } from '../components/hero-section';
import { CodeEditor } from '../components/code-editor';
import { FeatureGrid } from '../components/feature-grid';
import { MarketplaceSidebar } from '../components/marketplace-sidebar';
import { Testimonials } from '../components/testimonials';
import { CTASection } from '../components/cta-section';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <CodeEditor />
      <div id="features">
        <FeatureGrid />
      </div>
      <MarketplaceSidebar />
      <Testimonials />
      <CTASection />

      <footer className="border-t border-[#222222] py-12 px-8">
        <div className="max-w-7xl mx-auto text-center text-[#666666]">
          <p>© 2026 AI Code Pro. Empowering developers worldwide.</p>
        </div>
      </footer>
    </>
  );
}
