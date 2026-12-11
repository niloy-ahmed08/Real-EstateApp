import { motion } from 'framer-motion';
import { REAL_ESTATE_IMAGES } from '../assets';
import { Button, Container, ImageWithFallback, SectionHeading } from '../components/common';
import { EASE_ARCHITECTURAL, VIEWPORT_ONCE } from '../utils/motion';

const PILLARS = [
  {
    kicker: '01. Legal Clarity',
    title: 'Verified Title Diligence',
    description:
      'Every property undergoes independent CS, SA, RS, and mutation verification prior to listing.',
  },
  {
    kicker: '02. Climate Design',
    title: 'Built for Tropical Living',
    description:
      'Cross-ventilation, shaded deep verandas, and South-facing orientation sit at the core of our portfolio.',
  },
  {
    kicker: '03. Direct Advisory',
    title: 'Transparent Pricing',
    description:
      'Clear square-foot pricing in BDT without hidden brokerage surcharges or opaque handover schedules.',
  },
];

export function AboutPage() {
  return (
    <div className="py-14 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHeading
              kicker="About RAFSAN"
              title="Architectural Integrity in Bangladesh Real Estate"
              subtitle="Founded in Dhaka, RAFSAN partners with homeowners, families, and institutional investors to deliver calm, climate-responsive properties across Bangladesh."
              animateOnMount
            />
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: EASE_ARCHITECTURAL }}
              className="mt-6 flex flex-wrap gap-4"
            >
              <Button to="/properties" variant="primary" size="md">
                Explore Properties
              </Button>
              <Button to="/contact" variant="outline" size="md">
                Contact Advisory
              </Button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: EASE_ARCHITECTURAL }}
            className="lg:col-span-6"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-xl border border-[#E2E8E5] bg-white">
              <ImageWithFallback
                src={REAL_ESTATE_IMAGES.cityDhakaNeighborhood}
                alt="Tree-lined lakeside residential avenue in Dhaka"
                label="Dhaka Residential Architecture"
                className="h-full w-full"
              />
            </div>
          </motion.div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PILLARS.map((pillar, index) => (
            <motion.div
              key={pillar.kicker}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
                ease: EASE_ARCHITECTURAL,
              }}
              className="rounded-xl border border-[#E2E8E5] bg-white p-6"
            >
              <p className="text-xs font-medium text-[#174C3C]">{pillar.kicker}</p>
              <h3 className="mt-2 font-display text-lg font-semibold text-[#17211D]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52605A]">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </div>
  );
}
