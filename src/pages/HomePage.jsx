import { HeroSection } from '../components/landing/HeroSection';
import { FeatureCarouselSection } from '../components/landing/FeatureCarouselSection';
import { BentoFeaturesSection } from '../components/landing/BentoFeaturesSection';
import { WorkflowShowcase } from '../components/landing/WorkflowShowcase';
import { CTASection } from '../components/landing/CTASection';

export function HomePage() {
  return (
    <main className="landing-page">
      <HeroSection />
      <FeatureCarouselSection />
      <BentoFeaturesSection />
      <WorkflowShowcase />
      <CTASection />
    </main>
  );
}
