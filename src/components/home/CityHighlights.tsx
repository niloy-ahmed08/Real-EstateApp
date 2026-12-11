import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { CITY_HIGHLIGHTS } from '../../data/cities';
import { EASE_ARCHITECTURAL, VIEWPORT_ONCE } from '../../utils/motion';
import { Container, ImageWithFallback, SectionHeading } from '../common';

export function CityHighlights() {
  return (
    <section className="py-16 lg:py-24">
      <Container>
        <SectionHeading
          kicker="Presence Across Bangladesh"
          title="City & Neighborhood Highlights"
          subtitle="Explore verified residential and commercial enclaves across Bangladesh’s five primary real estate destinations."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {CITY_HIGHLIGHTS.map((item, index) => {
            const isPrimary = index < 2;
            const spanClass = isPrimary ? 'lg:col-span-3' : 'lg:col-span-2';

            return (
              <motion.article
                key={item.city}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                whileHover={{ y: -4 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.08,
                  ease: EASE_ARCHITECTURAL,
                }}
                className={`group flex flex-col overflow-hidden rounded-xl border border-[#E2E8E5] bg-white transition-[border-color,box-shadow] duration-300 hover:border-[#174C3C]/45 hover:shadow-[0_16px_36px_-14px_rgba(23,33,29,0.12)] ${spanClass}`}
              >
                <Link
                  to={`/properties?city=${encodeURIComponent(item.city)}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#DCEBE3]/40"
                >
                  <ImageWithFallback
                    src={item.image}
                    alt={`${item.city} architecture and neighborhood`}
                    label={item.city}
                    className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17211D]/55 via-[#17211D]/15 to-transparent opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100"
                  />
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-medium text-[#52605A]">
                    {item.neighborhoods}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-[#17211D] transition-colors duration-200 group-hover:text-[#174C3C]">
                    {item.city}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#52605A]">
                    {item.description}
                  </p>

                  <div className="mt-5 border-t border-[#E2E8E5] pt-4">
                    <Link
                      to={`/properties?city=${encodeURIComponent(item.city)}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#174C3C] transition-colors hover:text-[#113A2D]"
                    >
                      Explore Properties
                      <FiArrowUpRight
                        className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
