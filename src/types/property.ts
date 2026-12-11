export enum PropertyType {
  Apartment = 'Apartment',
  House = 'House',
  Villa = 'Villa',
  Commercial = 'Commercial',
  Land = 'Land',
}

export enum ListingPurpose {
  Buy = 'Buy',
  Rent = 'Rent',
}

export enum PropertyStatus {
  Ready = 'Ready',
  UnderConstruction = 'Under Construction',
  Upcoming = 'Upcoming',
}

export enum BangladeshCity {
  Dhaka = 'Dhaka',
  Chattogram = 'Chattogram',
  Sylhet = 'Sylhet',
  Rajshahi = 'Rajshahi',
  CoxsBazar = "Cox's Bazar",
}

export interface PropertyLocation {
  area: string;
  city: BangladeshCity;
  address: string;
  postalCode?: string;
}

export interface PropertySpecs {
  areaSqFt: number;
  landKatha?: number;
  bedrooms: number;
  bathrooms: number;
  balconies: number;
  parkingSpaces: number;
  floorLevel?: string;
  facing: 'South' | 'North' | 'East' | 'West' | 'Corner';
  handoverYear: number;
}

export interface Property {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  purpose: ListingPurpose;
  type: PropertyType;
  status: PropertyStatus;
  priceBdt: number;
  pricePerSqFtBdt?: number;
  location: PropertyLocation;
  specs: PropertySpecs;
  featured: boolean;
  coverImage: string;
  gallery: string[];
  description: string;
  highlights: string[];
  amenities: string[];
  developerApproval: string;
}

export interface CityHighlight {
  city: BangladeshCity;
  tagline: string;
  description: string;
  neighborhoods: string;
  image: string;
}

export type PropertySortOption = 'featured' | 'price-asc' | 'price-desc' | 'area-desc';

export interface PropertyFilterState {
  search: string;
  city: BangladeshCity | 'All';
  purpose: ListingPurpose | 'All';
  type: PropertyType | 'All';
  minBedrooms: number;
  sortBy: PropertySortOption;
}
