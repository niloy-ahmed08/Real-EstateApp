import { motion } from 'framer-motion';
import { FiArrowUpRight, FiMapPin } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { Property } from '../../types/property';
import { formatAreaSqFt, formatBdtPrice, formatLandSize } from '../../utils/formatters';
import { EASE_ARCHITECTURAL, VIEWPORT_ONCE } from '../../utils/motion';
import { ImageWithFallback } from '../common';

interface PropertyCardProps {
  property: Property;
  index?: number;
  animateOnMount?: boolean;
}

export function PropertyCard({
  property,
  index = 0,
  animateOnMount = false,
}: PropertyCardProps) {
  const sizeLabel = property.specs.landKatha
    ? `${formatLandSize(property.specs.landKatha)} · ${formatAreaSqFt(property.specs.areaSqFt)}`
    : formatAreaSqFt(property.specs.areaSqFt);

  const staggerDelay = Math.min(index, 5) * 0.08;

  const entranceProps = animateOnMount
    ? {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
      }
    : {
        initial: { opacity: 0, y: 22 },
        whileInView: { opacity: 1, y: 0 },
        viewport: VIEWPORT_ONCE,
      };

  return (
    <motion.article
      {...entranceProps}
      whileHover={{ y: -4 }}
      transition={{
        duration: 0.6,
        delay: staggerDelay,
        ease: EASE_ARCHITECTURAL,
      }}
      className="group flex flex-col overflow-hidden rounded-xl border border-[#E2E8E5] bg-white transition-[border-color,box-shadow] duration-300 hover:border-[#174C3C]/45 hover:shadow-[0_16px_36px_-14px_rgba(23,33,29,0.12)]"
    >
      <Link
        to={`/properties/${property.slug}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#DCEBE3]/40"
      >
        <ImageWithFallback
          src={property.coverImage}
          alt={`${property.title} in ${property.location.area}, ${property.location.city}`}
          label={`${property.location.area}, ${property.location.city}`}
          className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17211D]/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs font-medium text-[#52605A]">
          <span className="text-[#174C3C]">{property.purpose}</span>
          <span aria-hidden="true">·</span>
          <span>{property.type}</span>
          <span aria-hidden="true">·</span>
          <span>{property.status}</span>
        </div>

        <Link to={`/properties/${property.slug}`} className="mt-2 block">
          <h3 className="font-display text-lg font-semibold tracking-tight text-[#17211D] transition-colors duration-200 group-hover:text-[#174C3C]">
            {property.title}
          </h3>
        </Link>

        <p className="mt-1 flex items-center gap-1.5 text-sm text-[#52605A]">
          <FiMapPin className="h-3.5 w-3.5 shrink-0 text-[#174C3C]" aria-hidden="true" />
          <span className="truncate">
            {property.location.area}, {property.location.city}
          </span>
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#E2E8E5] pt-4 text-xs text-[#52605A] tabular-nums">
          <span>{sizeLabel}</span>
          {property.specs.bedrooms > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span>{property.specs.bedrooms} Beds</span>
            </>
          )}
          {property.specs.bathrooms > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span>{property.specs.bathrooms} Baths</span>
            </>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between gap-4 pt-5">
          <span className="font-display text-base font-semibold text-[#17211D] tabular-nums">
            {formatBdtPrice(property.priceBdt, property.purpose)}
          </span>
          <Link
            to={`/properties/${property.slug}`}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#DCEBE3]/70 px-3.5 py-2 text-xs font-medium text-[#174C3C] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#174C3C] hover:text-white"
          >
            View Details
            <FiArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
