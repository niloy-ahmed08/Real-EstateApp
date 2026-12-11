import { FiSearch } from 'react-icons/fi';
import { Button, Container, SectionHeading } from '../components/common';
import { PropertyCard, PropertyFilters } from '../components/properties';
import { usePropertyFilters } from '../hooks/usePropertyFilters';

export function PropertiesPage() {
  const {
    filters,
    filteredProperties,
    activeFilters,
    activeFilterCount,
    setSearch,
    setCity,
    setPurpose,
    setType,
    setMinBedrooms,
    setSortBy,
    resetFilters,
  } = usePropertyFilters();

  return (
    <div className="py-12 lg:py-16">
      <Container>
        <SectionHeading
          kicker="Property Directory"
          title="Verified Properties Across Bangladesh"
          subtitle="Search by neighborhood or building name, filter by property type or bedroom count, and compare transparent BDT pricing."
          animateOnMount
        />

        <div className="mt-8">
          <PropertyFilters
            filters={filters}
            activeFilters={activeFilters}
            activeFilterCount={activeFilterCount}
            totalResults={filteredProperties.length}
            onSearchChange={setSearch}
            onCityChange={setCity}
            onPurposeChange={setPurpose}
            onTypeChange={setType}
            onMinBedroomsChange={setMinBedrooms}
            onSortByChange={setSortBy}
            onResetFilters={resetFilters}
          />
        </div>

        {filteredProperties.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProperties.map((property, index) => (
              <PropertyCard
                key={property.id}
                property={property}
                index={index}
                animateOnMount
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-xl border border-[#E2E8E5] bg-white px-6 py-16 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#DCEBE3]/60 text-[#174C3C]">
              <FiSearch className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-display text-lg font-semibold text-[#17211D]">
              No properties match your selected filters
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#52605A]">
              Try widening your search query, choosing a different city, or resetting active property filters.
            </p>
            <div className="mt-6">
              <Button variant="primary" onClick={resetFilters}>
                Clear All Filters
              </Button>
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}
