
import { TourPackage } from '@/types/tour';

export const defaultTours: TourPackage[] = [
  {
    id: '1',
    name: 'Heritage Central',
    regions: ['Cape Coast Castle', 'Elmina Castle', 'Kakum National Park'],
    duration: '1 day',
    soloPrice: 300,
    groupPrice: 270,
    inclusions: ['AC vehicle', 'guide', 'entry fees', 'canopy walk', 'snacks & water'],
    description: 'Explore Ghana\'s rich heritage with visits to historic castles and tropical rainforest.',
    category: 'heritage',
    image: '/images/tours/heritage-central.jpg'
  },
  {
    id: '2', 
    name: 'Wild Volta Honeymoon',
    regions: ['Aburi Botanical Gardens', 'Lake Volta Cruise', 'Tafi Atome Monkey Sanctuary', 'Wli Waterfalls'],
    duration: '2 days / 1 night',
    soloPrice: 480,
    groupPrice: 450,
    inclusions: ['AC transport', 'lodging near Lake Volta', 'meals', 'entry', 'boat cruise'],
    description: 'Perfect romantic getaway combining nature, wildlife and scenic beauty.',
    category: 'nature',
    image: '/images/tours/wild-volta.jpg'
  },
  {
    id: '3',
    name: 'Savannah Safari Adventure', 
    regions: ['Mole National Park'],
    duration: '3 days / 2 nights',
    soloPrice: 1100,
    groupPrice: 1020,
    inclusions: ['Domestic flight', 'safari drives', 'lodge', 'meals', 'guide'],
    description: 'Ultimate wildlife safari experience in Ghana\'s premier national park.',
    category: 'safari',
    image: '/images/tours/safari-adventure.jpg'
  },
  {
    id: '4',
    name: 'Coastal & Stilt Village Explorer',
    regions: ['Nzulezu Stilt Village', 'Cape Coast + Elmina Castles', 'Beach time at Elmina/Bussua'],
    duration: '2 days / 1 night',
    soloPrice: 550,
    groupPrice: 520,
    inclusions: ['Transport', 'stilt village canoe', 'beach lodging', 'guided tours', 'meals'],
    description: 'Unique cultural experience combining heritage sites with traditional stilt village.',
    category: 'heritage',
    image: '/images/tours/stilt-village.jpg'
  },
  {
    id: '5',
    name: 'Accra Culture & Museum Half-Day',
    regions: ['Kwame Nkrumah Memorial Park', 'Ghana National Museum', 'Museum of Science & Tech', 'Despite Museum'],
    duration: '4 hours',
    soloPrice: 160,
    groupPrice: 140,
    inclusions: ['AC minivan', 'admissions', 'knowledgeable local guide'],
    description: 'Comprehensive cultural tour of Accra\'s most important museums and landmarks.',
    category: 'culture',
    image: '/images/tours/accra-culture.jpg'
  },
  {
    id: '6',
    name: 'Ashanti Royal Heritage',
    regions: ['Manhyia Palace Museum', 'Kente craft village (Bonwire/Ntonso/Bobiri)'],
    duration: '1 day',
    soloPrice: 450,
    groupPrice: 420,
    inclusions: ['Round-trip transport from Kumasi', 'entry', 'craft demonstrations', 'guide'],
    description: 'Immerse yourself in Ashanti royal culture and traditional craftsmanship.',
    category: 'heritage',
    image: '/images/tours/ashanti-heritage.jpg'
  },
  {
    id: '7',
    name: 'Eco‑Brong Ahafo Trail',
    regions: ['Kintampo Waterfalls', 'Boabeng‑Fiema Monkey Sanctuary', 'Tanoboase Sacred Grove'],
    duration: '2 days / 1 night',
    soloPrice: 520,
    groupPrice: 490,
    inclusions: ['Transport', 'entry fees', 'community lodge', 'guide', 'meals'],
    description: 'Eco-adventure through pristine waterfalls, wildlife sanctuaries and sacred groves.',
    category: 'nature',
    image: '/images/tours/eco-brong.jpg'
  },
  {
    id: '8',
    name: 'Eastern Peaks & Falls Escape',
    regions: ['Mount Afadjato/Liati Wote', 'Tagbo Falls', 'Amedzofe village viewpoint'],
    duration: '2 days / 1 night',
    soloPrice: 490,
    groupPrice: 460,
    inclusions: ['Hiking guide', 'lodging', 'meals', 'entry fees'],
    description: 'Mountain hiking adventure with breathtaking views and cascading waterfalls.',
    category: 'nature',
    image: '/images/tours/eastern-peaks.jpg'
  },
  // Calendar Tours
  {
    id: 'cal-1',
    name: 'Love Trip – Aqua Safari Experience',
    regions: ['Aqua Safari Resort', 'Ada Foah', 'Volta Estuary'],
    duration: 'Full Day',
    soloPrice: 799,
    groupPrice: 799,
    inclusions: ['AC transport', 'food (lunch included)', 'activity fees', 'guides', 'welcome drink', 'coordination fee'],
    description: 'Valentine\'s Day special! Water slides, kayaking, pool games, and a scenic Volta Estuary boat cruise.',
    category: 'calendar',
    date: '14th February',
    currency: 'GHS',
    image: '/images/tours/aqua-safari.jpg',
    highlights: ['Water slides & kayaking', 'Volta Estuary boat cruise', 'Beach relaxation & photos', 'Perfect Valentine\'s experience'],
    itinerary: [
      {
        items: [
          { time: '06:30', activity: 'Meet at Accra departure point' },
          { time: '07:00', activity: 'Depart for Aqua Safari (Ada Foah) – approx 2–2.5 hr drive' },
          { time: '09:45', activity: 'Arrival & welcome drink' },
          { time: '10:00', activity: 'Aqua Safari Activities: Water slides, kayaking, pool games' },
          { time: '12:00', activity: 'Estuary Boat Cruise on Volta Estuary (optional)' },
          { time: '13:00', activity: 'Lunch (GHS 50; included)' },
          { time: '14:00', activity: 'Beach relaxation & photos' },
          { time: '15:30', activity: 'Games / optional cultural stroll nearby' },
          { time: '17:00', activity: 'Depart for Accra' },
          { time: '19:30', activity: 'Arrive in Accra' },
        ]
      }
    ]
  },
  {
    id: 'cal-2',
    name: 'Freedom FunFest – Mesum, Sip & Paint + Beach',
    regions: ['Kokrobite Beach', 'Ada Beach'],
    duration: 'Full Day',
    soloPrice: 599,
    groupPrice: 599,
    inclusions: ['AC transport', 'food (lunch included)', 'sip & paint materials', 'beach entry', 'service fee'],
    description: 'Independence Day celebration with creative fun, sip & paint, group games and beach vibes!',
    category: 'calendar',
    date: '6th March',
    currency: 'GHS',
    image: '/images/tours/freedom-funfest.jpg',
    highlights: ['Sip & Paint session with refreshments', 'Group games & icebreakers', 'Beach swimming & photography', 'Creative fun + beach vibes'],
    itinerary: [
      {
        items: [
          { time: '07:00', activity: 'Meet at Accra departure point' },
          { time: '07:30', activity: 'Depart for beach location (Kokrobite / Ada Beach)' },
          { time: '09:30', activity: 'Arrival, welcome & setup' },
          { time: '10:00', activity: 'Mesum (Group Games / Icebreakers)' },
          { time: '11:30', activity: 'Sip & Paint Session – guided painting with refreshments' },
          { time: '13:00', activity: 'Lunch (GHS 50 included)' },
          { time: '14:30', activity: 'Beach Time / Swimming / Photography' },
          { time: '16:30', activity: 'Wrap-up & group photo' },
          { time: '17:00', activity: 'Depart for Accra' },
          { time: '19:00', activity: 'Arrive in Accra' },
        ]
      }
    ]
  },
  {
    id: 'cal-3',
    name: 'Workers\' Day Chill – Ada Foah Experience',
    regions: ['Ada Foah', 'Volta Estuary'],
    duration: 'Full Day',
    soloPrice: 650,
    groupPrice: 650,
    inclusions: ['AC transport', 'boat cruise', 'beach access', 'lunch', 'professional tour coordination', 'group photos'],
    description: 'Workers\' Day escape to Ada Foah with a scenic Volta Estuary boat cruise, beach leisure, and relaxation.',
    category: 'calendar',
    date: '1st May',
    currency: 'GHS',
    image: '/images/tours/ada-foah.jpg',
    highlights: ['Volta Estuary boat cruise', 'Beach leisure & swimming', 'Networking & games', 'Full relaxation day'],
    itinerary: [
      {
        items: [
          { time: '05:45 – 06:15', activity: 'Assembly at Accra pickup point, briefing, water distribution' },
          { time: '06:15 – 08:45', activity: 'Depart Accra → Ada Foah (AC bus / coaster)' },
          { time: '09:00 – 09:30', activity: 'Arrival & welcome, light stretching / orientation' },
          { time: '09:30 – 11:00', activity: 'Volta Estuary Boat Cruise – scenic views, bird watching, photography' },
          { time: '11:15 – 13:00', activity: 'Beach leisure & relaxation – swimming, games, networking' },
          { time: '13:00 – 14:00', activity: 'Lunch (GHS 50 – included)' },
          { time: '14:00 – 16:30', activity: 'Chill time – optional beach games, music, group photos' },
          { time: '16:45 – 19:30', activity: 'Depart Ada → Accra, arrival & tour close' },
        ]
      }
    ]
  },
  {
    id: 'cal-4',
    name: 'Volta Eco Discovery – History & Nature',
    regions: ['Accra', 'Hohoe', 'Wli Waterfalls', 'Tafi Atome Monkey Sanctuary'],
    duration: '3 Days / 2 Nights',
    soloPrice: 2250,
    groupPrice: 2250,
    inclusions: ['All transport (Accra–Volta–Accra)', 'accommodation (2 nights)', 'all entry fees', 'all meals listed', 'professional guide', 'Dennel Travel & Tour coordination'],
    description: 'A 3-day adventure through Accra\'s history and Volta Region\'s breathtaking nature – waterfalls, monkey sanctuary, and more.',
    category: 'calendar',
    date: '22nd September',
    currency: 'GHS',
    image: '/images/tours/volta-discovery.jpg',
    highlights: ['National Museum & Kwame Nkrumah Mausoleum', 'Wli Waterfalls hiking & swimming', 'Tafi Atome Monkey Sanctuary', 'James Fort Jamestown history'],
    itinerary: [
      {
        day: 'Day 1 – Accra Historical Experience',
        items: [
          { time: '07:00 – 07:30', activity: 'Assembly & briefing (Accra)' },
          { time: '07:30 – 09:00', activity: 'National Museum of Ghana – political & cultural history' },
          { time: '09:30 – 10:30', activity: 'Kwame Nkrumah Mausoleum Area – independence history & photos' },
          { time: '11:00 – 12:30', activity: 'James Fort (Jamestown) – colonial & slave-trade history' },
          { time: '13:00 – 14:00', activity: 'Lunch (GHS 50 – included)' },
          { time: '14:30 – 18:30', activity: 'Depart Accra → Hohoe (Volta Region)' },
          { time: '19:00', activity: 'Hotel check-in, dinner & rest' },
        ]
      },
      {
        day: 'Day 2 – Wli Waterfalls Adventure',
        items: [
          { time: '07:30 – 08:30', activity: 'Breakfast' },
          { time: '09:00 – 13:00', activity: 'Wli Waterfalls (Lower & Upper Falls) – guided forest hike, swimming & photography' },
          { time: '13:30 – 14:30', activity: 'Lunch (GHS 50 – included)' },
          { time: '15:00 – 17:30', activity: 'Relaxation / village walk' },
          { time: '19:00', activity: 'Dinner & overnight stay' },
        ]
      },
      {
        day: 'Day 3 – Tafi Atome & Return',
        items: [
          { time: '07:30 – 08:30', activity: 'Breakfast & checkout' },
          { time: '09:30 – 11:30', activity: 'Tafi Atome Monkey Sanctuary – cultural storytelling, monkey interaction' },
          { time: '12:30 – 13:30', activity: 'Lunch (GHS 50 – included)' },
          { time: '14:00 – 19:30', activity: 'Return journey to Accra – end of tour' },
        ]
      }
    ]
  }
];
