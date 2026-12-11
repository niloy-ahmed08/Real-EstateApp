import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiSearch, FiSliders, FiX } from 'react-icons/fi';
import { ActiveFilterBadge } from '../../hooks/usePropertyFilters';
import {
  BangladeshCity,
  ListingPurpose,
  PropertyFilterState,
  PropertySortOption,
  PropertyType,
} from '../../types/property';
import { EASE_ARCHITECTURAL } from '../../utils/motion';
import { Button } from '../common';

interface PropertyFiltersProps {
  filters: PropertyFilterState;
  activeFilters: ActiveFilterBadge[];
  activeFilterCount: number;
  totalResults: number;
  onSearchChange: (value: string) => void;
  onCityChange: (value: BangladeshCity | 'All') => void;
  onPurposeChange: (value: ListingPurpose | 'All') => void;
  onTypeChange: (value: PropertyType | 'All') => void;
  onMinBedroomsChange: (value: number) => void;
  onSortByChange: (value: PropertySortOption) => void;
  onResetFilters: () => void;
}

const PROPERTY_TYPES: Array<PropertyType | 'All'> = [
  'All',
  PropertyType.Apartment,
  PropertyType.House,
  PropertyType.Villa,
  PropertyType.Commercial,
  PropertyType.Land,
];

const CITIES: Array<BangladeshCity | 'All'> = [
  'All',
  BangladeshCity.Dhaka,
  BangladeshCity.Chattogram,
  BangladeshCity.Sylhet,
  BangladeshCity.Rajshahi,
  BangladeshCity.CoxsBazar,
];

const PURPOSES: Array<ListingPurpose | 'All'> = [
  'All',
  ListingPurpose.Buy,
  ListingPurpose.Rent,
];

const BEDROOM_OPTIONS: Array<{ label: string; value: number }> = [
  { label: 'Any Beds', value: 0 },
  { label: '1+ Beds', value: 1 },
  { label: '2+ Beds', value: 2 },
  { label: '3+ Beds', value: 3 },
  { label: '4+ Beds', value: 4 },
];

export function PropertyFilters({
  filters,
  activeFilters,
  activeFilterCount,
  totalResults,
  onSearchChange,
  onCityChange,
  onPurposeChange,
  onTypeChange,
  onMinBedroomsChange,
  onSortByChange,
  onResetFilters,
}: PropertyFiltersProps) {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filterFieldsContent = (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
      {/* Property Type Segmented Filter */}
      <div className="lg:col-span-6">
        <span className="mb-1.5 block text-xs font-medium text-[#52605A]">
          Property Type
        </span>
        <div className="flex flex-wrap gap-1.5">
          {PROPERTY_TYPES.map((type) => {
            const isActive = filters.type === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => onTypeChange(type)}
                className={`min-h-[38px] rounded-lg px-3.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#174C3C] text-white'
                    : 'bg-[#F5F7F6] text-[#17211D] hover:bg-[#DCEBE3]/60'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </div>

      {/* City, Purpose, and Bedrooms */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-6">
        <div>
          <label
            htmlFor="filter-city"
            className="mb-1.5 block text-xs font-medium text-[#52605A]"
          >
            City
          </label>
          <select
            id="filter-city"
            value={filters.city}
            onChange={(e) => onCityChange(e.target.value as BangladeshCity | 'All')}
            className="min-h-[40px] w-full rounded-lg border border-[#E2E8E5] bg-[#F5F7F6] px-3 text-xs font-medium text-[#17211D] focus:border-[#174C3C] focus:bg-white focus:outline-none"
          >
            {CITIES.map((city) => (
              <option key={city} value={city}>
                {city === 'All' ? 'All Cities' : city}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-purpose"
            className="mb-1.5 block text-xs font-medium text-[#52605A]"
          >
            Purpose
          </label>
          <select
            id="filter-purpose"
            value={filters.purpose}
            onChange={(e) => onPurposeChange(e.target.value as ListingPurpose | 'All')}
            className="min-h-[40px] w-full rounded-lg border border-[#E2E8E5] bg-[#F5F7F6] px-3 text-xs font-medium text-[#17211D] focus:border-[#174C3C] focus:bg-white focus:outline-none"
          >
            {PURPOSES.map((purpose) => (
              <option key={purpose} value={purpose}>
                {purpose === 'All' ? 'Buy & Rent' : purpose}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-bedrooms"
            className="mb-1.5 block text-xs font-medium text-[#52605A]"
          >
            Bedrooms
          </label>
          <select
            id="filter-bedrooms"
            value={filters.minBedrooms}
            onChange={(e) => onMinBedroomsChange(Number(e.target.value))}
            className="min-h-[40px] w-full rounded-lg border border-[#E2E8E5] bg-[#F5F7F6] px-3 text-xs font-medium text-[#17211D] focus:border-[#174C3C] focus:bg-white focus:outline-none"
          >
            {BEDROOM_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.1, ease: EASE_ARCHITECTURAL }}
      className="space-y-4"
    >
      <div className="rounded-xl border border-[#E2E8E5] bg-white p-4 sm:p-5">
        {/* Top Row: Instant Search + Mobile Toggle + Sort */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <FiSearch
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52605A]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={filters.search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by property name, area, or city (e.g. Gulshan, Dhanmondi)..."
              aria-label="Search properties by name or location"
              className="min-h-[44px] w-full rounded-lg border border-[#E2E8E5] bg-[#F5F7F6] pl-10 pr-4 text-sm text-[#17211D] placeholder:text-[#52605A] focus:border-[#174C3C] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              aria-expanded={mobileFiltersOpen}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg border border-[#E2E8E5] bg-white px-4 text-sm font-medium text-[#17211D] transition-colors hover:bg-[#F5F7F6] md:hidden"
            >
              <FiSliders className="h-4 w-4 text-[#174C3C]" aria-hidden="true" />
              <span>Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}</span>
            </button>

            <div className="flex-1 md:w-52 md:flex-none">
              <select
                value={filters.sortBy}
                onChange={(e) => onSortByChange(e.target.value as PropertySortOption)}
                aria-label="Sort properties"
                className="min-h-[44px] w-full rounded-lg border border-[#E2E8E5] bg-[#F5F7F6] px-3.5 text-sm font-medium text-[#17211D] focus:border-[#174C3C] focus:bg-white focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="area-desc">Area: Largest First</option>
              </select>
            </div>
          </div>
        </div>

        {/* Desktop Filter Controls */}
        <div className="mt-4 hidden border-t border-[#E2E8E5] pt-4 md:block">
          {filterFieldsContent}
        </div>

        {/* Animated Mobile Filter Controls */}
        <AnimatePresence initial={false}>
          {mobileFiltersOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: EASE_ARCHITECTURAL }}
              className="overflow-hidden md:hidden"
            >
              <div className="mt-4 border-t border-[#E2E8E5] pt-4">
                {filterFieldsContent}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Results Count + Active Filter Indicators + Clear Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-medium text-[#17211D] tabular-nums">
            Showing {totalResults} {totalResults === 1 ? 'property' : 'properties'}
          </p>

          {activeFilters.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span aria-hidden="true" className="text-[#52605A]">
                ·
              </span>
              {activeFilters.map((badge) => (
                <button
                  key={badge.key}
                  type="button"
                  onClick={badge.clear}
                  aria-label={`Remove ${badge.label}`}
                  className="inline-flex min-h-[32px] items-center gap-1.5 rounded-md border border-[#E2E8E5] bg-white px-2.5 py-1 text-xs font-medium text-[#17211D] transition-colors hover:border-[#174C3C] hover:text-[#174C3C]"
                >
                  <span>{badge.label}</span>
                  <FiX className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ))}
            </div>
          )}
        </div>

        {activeFilterCount > 0 && (
          <Button variant="ghost" size="sm" onClick={onResetFilters}>
            Clear Filters
          </Button>
        )}
      </div>
    </motion.div>
  );
}
