import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { REAL_ESTATE_IMAGES } from '../../assets';
import { EASE_ARCHITECTURAL } from '../../utils/motion';
import { Button, Container, ImageWithFallback } from '../common';

export function HeroSection() {
  return (
    <section className="relative flex min-h-[76vh] items-end overflow-hidden bg-[#17211D] text-white sm:min-h-[82vh] lg:min-h-[86vh]">
      {/* Large Architectural Hero Visual with Smooth Fade & Subtle Scale */}
      <motion.div
        initial={{ opacity: 0.7, scale: 1.07 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: EASE_ARCHITECTURAL }}
        className="absolute inset-0"
      >
        <ImageWithFallback
          src={REAL_ESTATE_IMAGES.heroDhakaResidence}
          alt="Modern minimalist residential architecture by RAFSAN in Bangladesh"
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#17211D]/90 via-[#17211D]/45 to-[#17211D]/15"
        />
      </motion.div>

      <Container className="relative z-10 pb-16 pt-32 sm:pb-20 lg:pb-24">
        <div className="max-w-3xl">
          <h1 className="font-display text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[1.06] tracking-tight text-white">
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15, ease: EASE_ARCHITECTURAL }}
              className="block"
            >
              Find Your Place.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: EASE_ARCHITECTURAL }}
              className="block text-[#DCEBE3]"
            >
              Live Your Way.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.42, ease: EASE_ARCHITECTURAL }}
            className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg"
          >
            Discover exceptional properties across Bangladesh.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.54, ease: EASE_ARCHITECTURAL }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <motion.div
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: EASE_ARCHITECTURAL }}
            >
              <Button to="/properties" variant="primary" size="lg">
                Explore Properties
                <FiArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: EASE_ARCHITECTURAL }}
            >
              <Button
                to="/contact"
                variant="outline"
                size="lg"
                className="!border-white/35 !bg-white/10 !text-white backdrop-blur-xs hover:!bg-white/20"
              >
                Contact Us
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
