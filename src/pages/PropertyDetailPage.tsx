import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { FiArrowLeft, FiCheck, FiMapPin } from 'react-icons/fi';
import { Link, useParams } from 'react-router-dom';
import { Button, Container, ImageWithFallback } from '../components/common';
import { PROPERTIES } from '../data/properties';
import { formatAreaSqFt, formatBdtPrice, formatLandSize } from '../utils/formatters';
import { EASE_ARCHITECTURAL } from '../utils/motion';

export function PropertyDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const property = PROPERTIES.find((item) => item.slug === slug);

  const [activeImage, setActiveImage] = useState<string>('');

  useEffect(() => {
    if (property) {
      setActiveImage(property.coverImage);
    }
  }, [property]);

  if (!property) {
    return (
      <Container className="py-20">
        <div className="rounded-xl border border-[#E2E8E5] bg-white p-10 text-center">
          <h1 className="font-display text-2xl font-semibold text-[#17211D]">
            Property not found
          </h1>
          <p className="mt-2 text-sm text-[#52605A]">
            The listing you requested is no longer available or has moved.
          </p>
          <div className="mt-6">
            <Button to="/properties" variant="primary">
              Return to Properties
            </Button>
          </div>
        </div>
      </Container>
    );
  }

  const galleryImages =
    property.gallery.length > 0 ? property.gallery : [property.coverImage];
  const currentImage = activeImage || property.coverImage;

  return (
    <div className="py-12">
      <Container>
        <Link
          to="/properties"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#52605A] transition-colors hover:text-[#174C3C]"
        >
          <FiArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Properties
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#E2E8E5] bg-white">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentImage}
                  initial={{ opacity: 0.65, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.65 }}
                  transition={{ duration: 0.45, ease: EASE_ARCHITECTURAL }}
                  className="h-full w-full"
                >
                  <ImageWithFallback
                    src={currentImage}
                    alt={property.title}
                    label={`${property.location.area}, ${property.location.city}`}
                    className="h-full w-full"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {galleryImages.length > 1 && (
              <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
                {galleryImages.map((imageSrc, index) => {
                  const isSelected = currentImage === imageSrc;
                  return (
                    <motion.button
                      key={`${imageSrc}-${index}`}
                      type="button"
                      onClick={() => setActiveImage(imageSrc)}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.2, ease: EASE_ARCHITECTURAL }}
                      aria-label={`View gallery photo ${index + 1}`}
                      className={`aspect-[4/3] overflow-hidden rounded-lg border transition-colors ${
                        isSelected
                          ? 'border-[#174C3C] ring-2 ring-[#174C3C]/30'
                          : 'border-[#E2E8E5] opacity-80 hover:opacity-100'
                      }`}
                    >
                      <ImageWithFallback
                        src={imageSrc}
                        alt={`${property.title} view ${index + 1}`}
                        className="h-full w-full"
                      />
                    </motion.button>
                  );
                })}
              </div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE_ARCHITECTURAL }}
              className="mt-8"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#52605A]">
                <span className="text-[#174C3C]">{property.purpose}</span>
                <span aria-hidden="true">·</span>
                <span>{property.type}</span>
                <span aria-hidden="true">·</span>
                <span>{property.status}</span>
                <span aria-hidden="true">·</span>
                <span>{property.developerApproval}</span>
              </div>

              <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#17211D]">
                {property.title}
              </h1>

              <p className="mt-2 flex items-center gap-2 text-sm text-[#52605A]">
                <FiMapPin className="h-4 w-4 text-[#174C3C]" aria-hidden="true" />
                <span>
                  {property.location.address}, {property.location.city}
                </span>
              </p>

              <p className="mt-6 text-base leading-relaxed text-[#52605A]">
                {property.description}
              </p>

              {property.highlights.length > 0 && (
                <div className="mt-8 border-t border-[#E2E8E5] pt-8">
                  <h2 className="font-display text-lg font-semibold text-[#17211D]">
                    Architectural Highlights
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#17211D]">
                    {property.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2.5">
                        <FiCheck
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#174C3C]"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-8 border-t border-[#E2E8E5] pt-8">
                <h2 className="font-display text-lg font-semibold text-[#17211D]">
                  Amenities &amp; Infrastructure
                </h2>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {property.amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className="flex items-center gap-2.5 text-sm text-[#17211D]"
                    >
                      <FiCheck className="h-4 w-4 shrink-0 text-[#174C3C]" aria-hidden="true" />
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>

          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: EASE_ARCHITECTURAL }}
            className="lg:col-span-4"
          >
            <div className="rounded-xl border border-[#E2E8E5] bg-white p-6 lg:sticky lg:top-24">
              <p className="text-xs font-medium text-[#52605A]">Listing Price</p>
              <p className="mt-1 font-display text-2xl font-semibold text-[#174C3C] tabular-nums">
                {formatBdtPrice(property.priceBdt, property.purpose)}
              </p>
              {property.pricePerSqFtBdt && (
                <p className="mt-1 text-xs text-[#52605A] tabular-nums">
                  ৳ {property.pricePerSqFtBdt.toLocaleString('en-IN')} / sq ft
                </p>
              )}

              <dl className="mt-6 space-y-3 border-t border-[#E2E8E5] pt-5 text-sm tabular-nums">
                <div className="flex justify-between">
                  <dt className="text-[#52605A]">Area</dt>
                  <dd className="font-medium text-[#17211D]">
                    {property.specs.landKatha
                      ? `${formatLandSize(property.specs.landKatha)} (${formatAreaSqFt(property.specs.areaSqFt)})`
                      : formatAreaSqFt(property.specs.areaSqFt)}
                  </dd>
                </div>
                {property.specs.bedrooms > 0 && (
                  <div className="flex justify-between">
                    <dt className="text-[#52605A]">Bedrooms</dt>
                    <dd className="font-medium text-[#17211D]">{property.specs.bedrooms}</dd>
                  </div>
                )}
                {property.specs.bathrooms > 0 && (
                  <div className="flex justify-between">
                    <dt className="text-[#52605A]">Bathrooms</dt>
                    <dd className="font-medium text-[#17211D]">{property.specs.bathrooms}</dd>
                  </div>
                )}
                {property.specs.parkingSpaces > 0 && (
                  <div className="flex justify-between">
                    <dt className="text-[#52605A]">Parking</dt>
                    <dd className="font-medium text-[#17211D]">
                      {property.specs.parkingSpaces} Bays
                    </dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-[#52605A]">Facing</dt>
                  <dd className="font-medium text-[#17211D]">{property.specs.facing}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#52605A]">Handover</dt>
                  <dd className="font-medium text-[#17211D]">{property.specs.handoverYear}</dd>
                </div>
              </dl>

              <div className="mt-6 space-y-3">
                <motion.div
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: EASE_ARCHITECTURAL }}
                >
                  <Button to="/contact" variant="primary" className="w-full">
                    Request Private Viewing
                  </Button>
                </motion.div>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: EASE_ARCHITECTURAL }}
                  href={`https://wa.me/8801700000000?text=${encodeURIComponent(
                    `Hello RAFSAN, I am interested in "${property.title}" (${property.location.area}, ${property.location.city}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#E2E8E5] bg-[#F5F7F6] px-5 py-2.5 text-sm font-medium text-[#17211D] transition-colors hover:bg-[#DCEBE3]/60"
                >
                  <FaWhatsapp className="h-4 w-4 text-[#174C3C]" aria-hidden="true" />
                  Inquire on WhatsApp
                </motion.a>
              </div>
            </div>
          </motion.aside>
        </div>
      </Container>
    </div>
  );
}
