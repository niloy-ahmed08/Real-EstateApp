import {
  ArchitecturalPrinciples,
  CityHighlights,
  ConsultationCTA,
  FeaturedPreview,
  HeroSection,
} from '../components/home';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedPreview />
      <CityHighlights />
      <ArchitecturalPrinciples />
      <ConsultationCTA />
    </>
  );
}
