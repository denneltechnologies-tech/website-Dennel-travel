export interface ItineraryItem {
  time: string;
  activity: string;
}

export interface ItineraryDay {
  day?: string;
  items: ItineraryItem[];
}

export interface TourPackage {
  id: string;
  name: string;
  regions: string[];
  duration: string;
  soloPrice: number;
  groupPrice: number;
  inclusions: string[];
  description: string;
  category: 'heritage' | 'nature' | 'safari' | 'culture' | 'calendar';
  image: string;
  gallery?: string[];
  date?: string;
  currency?: string;
  itinerary?: ItineraryDay[];
  highlights?: string[];
}
