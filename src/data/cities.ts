import { REAL_ESTATE_IMAGES } from '../assets';
import { BangladeshCity, CityHighlight } from '../types/property';

export const CITY_HIGHLIGHTS: CityHighlight[] = [
  {
    city: BangladeshCity.Dhaka,
    tagline: 'Capital Residences & Corporate Corridors',
    description:
      'Quiet lakeside sanctuaries and Grade-A offices across Gulshan, Banani, Baridhara, Dhanmondi, Bashundhara, and Uttara.',
    neighborhoods: 'Gulshan · Banani · Dhanmondi · Baridhara',
    image: REAL_ESTATE_IMAGES.cityDhakaNeighborhood,
  },
  {
    city: BangladeshCity.Chattogram,
    tagline: 'Hillside Homes & Port City Commerce',
    description:
      'Low-density green ridge apartments in South Khulshi alongside prime commercial floors on Sheikh Mujib Road.',
    neighborhoods: 'South Khulshi · Nasirabad · Agrabad',
    image: REAL_ESTATE_IMAGES.heroDhakaResidence,
  },
  {
    city: BangladeshCity.Sylhet,
    tagline: 'Elevated Estates & Clear-Title Plots',
    description:
      'Serene, flood-free residential neighborhoods and verified family land parcels surrounded by northern tea-country calm.',
    neighborhoods: 'Shahjalal Upashahar · Amberkhana',
    image: REAL_ESTATE_IMAGES.exteriorVillaHouse,
  },
  {
    city: BangladeshCity.Rajshahi,
    tagline: 'Clean Urbanism Along the Padma',
    description:
      'Thermally thoughtful family houses and landscaped residential enclaves in Bangladesh’s cleanest riverside city.',
    neighborhoods: 'Padma R/A · Sopura · Kazla',
    image: REAL_ESTATE_IMAGES.interiorLiving,
  },
  {
    city: BangladeshCity.CoxsBazar,
    tagline: 'Coastal Villas & Marine Drive Retreats',
    description:
      'Horizon-facing hillside villas and boutique coastal residences overlooking the Bay of Bengal and Himchari ridges.',
    neighborhoods: 'Marine Drive · Himchari · Kolatoli',
    image: REAL_ESTATE_IMAGES.coastalCoxsBazar,
  },
];
