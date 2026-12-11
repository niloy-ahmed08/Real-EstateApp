import { motion } from 'framer-motion';
import { PROPERTIES } from '../../data/properties';
import { EASE_ARCHITECTURAL, VIEWPORT_ONCE } from '../../utils/motion';
import { Button, Container, SectionHeading } from '../common';
import { PropertyCard } from '../properties';

export function FeaturedPreview() {
  const featured = PROPERTIES.filter((property) => property.featured).slice(0, 3);

  return (
    <section className="border-b border-[#E2E8E5] bg-[#F5F7F6] py-16 lg:py-24">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            kicker="Curated Portfolio"
            title="Selected Residences Across Bangladesh"
            subtitle="Architecture-led homes and developments verified for clear titles and daylight orientation."
          />
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, delay: 0.15, ease: EASE_ARCHITECTURAL }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button to="/properties" variant="outline" size="md">
              View All Listings
            </Button>
          </motion.div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((property, index) => (
            <PropertyCard key={property.id} property={property} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
