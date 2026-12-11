import { motion } from 'framer-motion';
import { REAL_ESTATE_IMAGES } from '../../assets';
import { EASE_ARCHITECTURAL, VIEWPORT_ONCE } from '../../utils/motion';
import { Container, ImageWithFallback, SectionHeading } from '../common';

interface PrincipleItem {
  number: string;
  title: string;
  description: string;
}

const PRINCIPLES: PrincipleItem[] = [
  {
    number: '01.',
    title: 'Thoughtful Architecture',
    description:
      'Clean structural proportions, recessed balconies, and honest materials—fair-faced concrete, stone, and Burmese teak—that age gracefully in tropical monsoons.',
  },
  {
    number: '02.',
    title: 'Functional Living Spaces',
    description:
      'Column-free living volumes, separated formal and family zones, and practical utility kitchens planned around how Bangladeshi households actually live.',
  },
  {
    number: '03.',
    title: 'Natural Light & Ventilation',
    description:
      'South-facing solar orientation and cross-ventilated floor plans reduce daytime cooling loads while filling interiors with calm, natural daylight.',
  },
  {
    number: '04.',
    title: 'Quality Construction',
    description:
      'BNBC-compliant seismic engineering, certified steel and stone aggregates, acoustic glazing, and documented MEP testing across every structure.',
  },
  {
    number: '05.',
    title: 'Modern Lifestyle',
    description:
      'EV-ready basement bays, landscaped rooftop gardens, 24/7 access control, and transparent facility stewardship long after handover.',
  },
];

export function ArchitecturalPrinciples() {
  return (
    <section className="overflow-hidden border-y border-[#E2E8E5] bg-white py-16 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Alternating Left Reveal: Heading + Scaled Interior Photography */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, ease: EASE_ARCHITECTURAL }}
            className="lg:col-span-5"
          >
            <SectionHeading
              kicker="Design Ethos"
              title="Architectural Principles Behind Every Address"
              subtitle="We partner with leading Bangladeshi architects and structural engineers to build calm, enduring spaces."
            />

            <div className="mt-8 overflow-hidden rounded-xl border border-[#E2E8E5] bg-[#F5F7F6]">
              <motion.div
                initial={{ opacity: 0, scale: 1.06 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.85, ease: EASE_ARCHITECTURAL }}
                className="aspect-[4/3] w-full overflow-hidden"
              >
                <ImageWithFallback
                  src={REAL_ESTATE_IMAGES.interiorLiving}
                  alt="Sunlit minimalist living room with teak wood paneling and travertine floor"
                  label="RAFSAN Interior Standard"
                  className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03]"
                />
              </motion.div>
              <div className="border-t border-[#E2E8E5] bg-white px-5 py-3.5 text-xs text-[#52605A]">
                Daylit residence interior · Travertine stone &amp; Burmese teak joinery
              </div>
            </div>
          </motion.div>

          {/* Alternating Right Reveal: Staggered Editorial Principles */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE_ARCHITECTURAL }}
            className="lg:col-span-7"
          >
            <div className="divide-y divide-[#E2E8E5] rounded-xl border border-[#E2E8E5] bg-[#F5F7F6]">
              {PRINCIPLES.map((principle, index) => (
                <motion.div
                  key={principle.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: 0.55,
                    delay: 0.12 + index * 0.08,
                    ease: EASE_ARCHITECTURAL,
                  }}
                  className="p-6 transition-colors duration-200 hover:bg-[#DCEBE3]/25 sm:px-8"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-5">
                    <span className="font-display text-sm font-semibold text-[#174C3C] tabular-nums shrink-0">
                      {principle.number}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#17211D]">
                        {principle.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#52605A]">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
