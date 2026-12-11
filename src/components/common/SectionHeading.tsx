import { motion } from 'framer-motion';
import { EASE_ARCHITECTURAL, VIEWPORT_ONCE } from '../../utils/motion';

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  animateOnMount?: boolean;
  className?: string;
}

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = 'left',
  animateOnMount = false,
  className = '',
}: SectionHeadingProps) {
  const alignClasses = align === 'center' ? 'text-center mx-auto' : 'text-left';

  const containerProps = animateOnMount
    ? {
        initial: 'hidden',
        animate: 'visible',
      }
    : {
        initial: 'hidden',
        whileInView: 'visible',
        viewport: VIEWPORT_ONCE,
      };

  return (
    <motion.div
      {...containerProps}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.08,
          },
        },
      }}
      className={`max-w-2xl ${alignClasses} ${className}`}
    >
      {kicker && (
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.5, ease: EASE_ARCHITECTURAL },
            },
          }}
          className="mb-2 text-xs font-medium tracking-wide text-[#174C3C]"
        >
          {kicker}
        </motion.p>
      )}
      <motion.h2
        variants={{
          hidden: { opacity: 0, y: 16 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: EASE_ARCHITECTURAL },
          },
        }}
        className="text-2xl font-semibold tracking-tight text-[#17211D] sm:text-3xl"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 14 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.6, ease: EASE_ARCHITECTURAL },
            },
          }}
          className="mt-3 text-base leading-relaxed text-[#52605A]"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
