import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { FiArrowRight } from 'react-icons/fi';
import { REAL_ESTATE_IMAGES } from '../../assets';
import { EASE_ARCHITECTURAL, VIEWPORT_ONCE } from '../../utils/motion';
import { Button, Container, ImageWithFallback } from '../common';

export function ConsultationCTA() {
  return (
    <section className="py-16 lg:py-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.7, ease: EASE_ARCHITECTURAL }}
          className="relative overflow-hidden rounded-2xl bg-[#17211D] text-white"
        >
          <motion.div
            initial={{ opacity: 0.75, scale: 1.07 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.9, ease: EASE_ARCHITECTURAL }}
            className="absolute inset-0"
          >
            <ImageWithFallback
              src={REAL_ESTATE_IMAGES.exteriorVillaHouse}
              alt="Modern family residence courtyard by RAFSAN"
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#17211D]/95 via-[#174C3C]/85 to-[#17211D]/70"
            />
          </motion.div>

          <div className="relative z-10 px-6 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.1, delayChildren: 0.1 },
                },
              }}
              className="max-w-2xl"
            >
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.55, ease: EASE_ARCHITECTURAL },
                  },
                }}
                className="text-xs font-medium tracking-wide text-[#DCEBE3]"
              >
                Private Advisory
              </motion.p>

              <motion.h2
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.65, ease: EASE_ARCHITECTURAL },
                  },
                }}
                className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
              >
                Speak directly with a RAFSAN property specialist.
              </motion.h2>

              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.65, ease: EASE_ARCHITECTURAL },
                  },
                }}
                className="mt-4 text-base leading-relaxed text-white/85"
              >
                Whether you are acquiring a family residence in Dhaka, evaluating coastal villas in Cox&apos;s Bazar, or verifying land titles before investment, arrange a private site tour or confidential consultation.
              </motion.p>

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.65, ease: EASE_ARCHITECTURAL },
                  },
                }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <motion.div
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: EASE_ARCHITECTURAL }}
                >
                  <Button to="/contact" variant="secondary" size="lg">
                    Contact Us
                    <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </motion.div>

                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: EASE_ARCHITECTURAL }}
                  href="https://wa.me/8801700000000?text=Hello%20RAFSAN%20Real%20Estate%2C%20I%20would%20like%20to%20schedule%20a%20property%20consultation."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 backdrop-blur-xs transition-colors duration-200 hover:bg-white/20"
                >
                  <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                  Chat on WhatsApp
                </motion.a>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
