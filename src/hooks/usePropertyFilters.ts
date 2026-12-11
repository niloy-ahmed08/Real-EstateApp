import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PROPERTIES } from '../data/properties';
import {
  BangladeshCity,
  ListingPurpose,
  Property,
  PropertyFilterState,
  PropertySortOption,
  PropertyType,
} from '../types/property';

const DEFAULT_FILTERS: PropertyFilterState = {
  search: '',
  city: 'All',
  purpose: 'All',
  type: 'All',
  minBedrooms: 0,
  sortBy: 'featured',
};

function parseCityParam(value: string | null): BangladeshCity | 'All' {
  if (!value) return 'All';
  const match = Object.values(BangladeshCity).find(
    (c) => c.toLowerCase() === value.toLowerCase()
  );
  return match ?? 'All';
}

function parsePurposeParam(value: string | null): ListingPurpose | 'All' {
  if (!value) return 'All';
  const match = Object.values(ListingPurpose).find(
    (p) => p.toLowerCase() === value.toLowerCase()
  );
  return match ?? 'All';
}

function parseTypeParam(value: string | null): PropertyType | 'All' {
  if (!value) return 'All';
  const match = Object.values(PropertyType).find(
    (t) => t.toLowerCase() === value.toLowerCase()
  );
  return match ?? 'All';
}

function parseSortParam(value: string | null): PropertySortOption {
  if (value === 'price-asc' || value === 'price-desc' || value === 'area-desc') {
    return value;
  }
  return 'featured';
}

export interface ActiveFilterBadge {
  key: 'search' | 'city' | 'purpose' | 'type' | 'minBedrooms';
  label: string;
  clear: () => void;
}

export function usePropertyFilters(initialProperties: Property[] = PROPERTIES) {
  const [searchParams, setSearchParams] = useSearchParams();

  const [filters, setFilters] = useState<PropertyFilterState>(() => ({
    search: searchParams.get('search') ?? '',
    city: parseCityParam(searchParams.get('city')),
    purpose: parsePurposeParam(searchParams.get('purpose')),
    type: parseTypeParam(searchParams.get('type')),
    minBedrooms: Number(searchParams.get('beds') ?? 0) || 0,
    sortBy: parseSortParam(searchParams.get('sort')),
  }));

  // Sync if user navigates via external link with query params (e.g. Footer or City Card)
  useEffect(() => {
    const nextSearch = searchParams.get('search') ?? '';
    const nextCity = parseCityParam(searchParams.get('city'));
    const nextPurpose = parsePurposeParam(searchParams.get('purpose'));
    const nextType = parseTypeParam(searchParams.get('type'));
    const nextBeds = Number(searchParams.get('beds') ?? 0) || 0;
    const nextSort = parseSortParam(searchParams.get('sort'));

    setFilters({
      search: nextSearch,
      city: nextCity,
      purpose: nextPurpose,
      type: nextType,
      minBedrooms: nextBeds,
      sortBy: nextSort,
    });
  }, [searchParams]);

  const updateUrl = useCallback(
    (next: PropertyFilterState) => {
      const params = new URLSearchParams();
      if (next.search.trim()) params.set('search', next.search.trim());
      if (next.city !== 'All') params.set('city', next.city);
      if (next.purpose !== 'All') params.set('purpose', next.purpose);
      if (next.type !== 'All') params.set('type', next.type);
      if (next.minBedrooms > 0) params.set('beds', String(next.minBedrooms));
      if (next.sortBy !== 'featured') params.set('sort', next.sortBy);
      setSearchParams(params, { replace: true });
    },
    [setSearchParams]
  );

  const setFilterField = useCallback(
    <K extends keyof PropertyFilterState>(key: K, value: PropertyFilterState[K]) => {
      setFilters((prev) => {
        const next = { ...prev, [key]: value };
        updateUrl(next);
        return next;
      });
    },
    [updateUrl]
  );

  const setSearch = useCallback((search: string) => setFilterField('search', search), [setFilterField]);
  const setCity = useCallback((city: BangladeshCity | 'All') => setFilterField('city', city), [setFilterField]);
  const setPurpose = useCallback(
    (purpose: ListingPurpose | 'All') => setFilterField('purpose', purpose),
    [setFilterField]
  );
  const setType = useCallback((type: PropertyType | 'All') => setFilterField('type', type), [setFilterField]);
  const setMinBedrooms = useCallback(
    (minBedrooms: number) => setFilterField('minBedrooms', minBedrooms),
    [setFilterField]
  );
  const setSortBy = useCallback(
    (sortBy: PropertySortOption) => setFilterField('sortBy', sortBy),
    [setFilterField]
  );

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
    setSearchParams({}, { replace: true });
  }, [setSearchParams]);

  const filteredProperties = useMemo(() => {
    const query = filters.search.trim().toLowerCase();

    const filtered = initialProperties.filter((property) => {
      if (filters.city !== 'All' && property.location.city !== filters.city) {
        return false;
      }
      if (filters.purpose !== 'All' && property.purpose !== filters.purpose) {
        return false;
      }
      if (filters.type !== 'All' && property.type !== filters.type) {
        return false;
      }
      if (filters.minBedrooms > 0 && property.specs.bedrooms < filters.minBedrooms) {
        return false;
      }
      if (query) {
        const searchableText = [
          property.title,
          property.subtitle,
          property.location.area,
          property.location.city,
          property.location.address,
          property.type,
        ]
          .join(' ')
          .toLowerCase();
        if (!searchableText.includes(query)) {
          return false;
        }
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      switch (filters.sortBy) {
        case 'price-asc':
          return a.priceBdt - b.priceBdt;
        case 'price-desc':
          return b.priceBdt - a.priceBdt;
        case 'area-desc':
          return b.specs.areaSqFt - a.specs.areaSqFt;
        case 'featured':
        default:
          return Number(b.featured) - Number(a.featured);
      }
    });
  }, [filters, initialProperties]);

  const activeFilters = useMemo<ActiveFilterBadge[]>(() => {
    const items: ActiveFilterBadge[] = [];
    if (filters.search.trim()) {
      items.push({
        key: 'search',
        label: `Search: "${filters.search.trim()}"`,
        clear: () => setSearch(''),
      });
    }
    if (filters.purpose !== 'All') {
      items.push({
        key: 'purpose',
        label: `Purpose: ${filters.purpose}`,
        clear: () => setPurpose('All'),
      });
    }
    if (filters.city !== 'All') {
      items.push({
        key: 'city',
        label: `City: ${filters.city}`,
        clear: () => setCity('All'),
      });
    }
    if (filters.type !== 'All') {
      items.push({
        key: 'type',
        label: `Type: ${filters.type}`,
        clear: () => setType('All'),
      });
    }
    if (filters.minBedrooms > 0) {
      items.push({
        key: 'minBedrooms',
        label: `${filters.minBedrooms}+ Bedrooms`,
        clear: () => setMinBedrooms(0),
      });
    }
    return items;
  }, [filters, setSearch, setPurpose, setCity, setType, setMinBedrooms]);

  return {
    filters,
    filteredProperties,
    activeFilters,
    activeFilterCount: activeFilters.length,
    setSearch,
    setCity,
    setPurpose,
    setType,
    setMinBedrooms,
    setSortBy,
    resetFilters,
  };
}
