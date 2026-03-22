import HeroSection          from './landing/HeroSection'
import FeaturesSection      from './landing/FeaturesSection'
import StudyModesSection    from './landing/StudyModesSection'
import StatsSection         from './landing/StatsSection'
import TestimonialsSection  from './landing/TestimonialsSection'
import PricingPreviewSection from './landing/PricingPreviewSection'
import CtaSection           from './landing/CtaSection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <StudyModesSection />
      <StatsSection />
      <TestimonialsSection />
      <PricingPreviewSection />
      <CtaSection />
    </>
  )
}
