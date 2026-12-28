import { pool } from './db.js';

const defaultTours = [
  {
    id: '1',
    name: 'Cape Coast & Elmina Heritage Tour',
    regions: ['Central Region'],
    duration: '1 day',
    soloPrice: 180,
    groupPrice: 140,
    inclusions: ['Transportation', 'Entry fees', 'Guided tour', 'Lunch'],
    description: 'Explore Ghana\'s poignant history at Cape Coast and Elmina Castles, UNESCO World Heritage sites, plus a walk through historic Elmina town.',
    category: 'heritage',
    image: 'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '2',
    name: 'Kakum Canopy & Cape Coast',
    regions: ['Central Region'],
    duration: '1 day',
    soloPrice: 200,
    groupPrice: 160,
    inclusions: ['Transportation', 'Canopy walkway fee', 'Castle entry', 'Lunch'],
    description: 'Experience the thrilling Kakum National Park canopy walkway suspended 40 meters above the rainforest, combined with a historical tour of Cape Coast Castle.',
    category: 'nature',
    image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '3',
    name: 'Aburi Gardens & Boti Falls',
    regions: ['Eastern Region'],
    duration: '1 day',
    soloPrice: 150,
    groupPrice: 120,
    inclusions: ['Transportation', 'Entry fees', 'Guided walk', 'Bottled water'],
    description: 'Escape the city to the cool Aburi Botanical Gardens and hike to the twin Boti Falls and Umbrella Rock in the lush Eastern Region.',
    category: 'nature',
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '4',
    name: 'Accra City Cultural Experience',
    regions: ['Greater Accra'],
    duration: '1 day',
    soloPrice: 120,
    groupPrice: 95,
    inclusions: ['Transportation', 'Museum entries', 'Local guide', 'Traditional lunch'],
    description: 'Discover the vibrant capital: Kwame Nkrumah Memorial Park, Independence Arch, Makola Market, Jamestown Lighthouse, and Arts Centre.',
    category: 'culture',
    image: 'https://images.unsplash.com/photo-1568632234157-ce7aecd03d0d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '5',
    name: 'Volta Lake & Wli Waterfalls',
    regions: ['Volta Region'],
    duration: '2 days / 1 night',
    soloPrice: 380,
    groupPrice: 310,
    inclusions: ['Transportation', '1-night accommodation', 'Meals', 'Boat cruise', 'Park fees'],
    description: 'Journey to West Africa\'s highest waterfall at Wli, visit the Tafi Atome Monkey Sanctuary, and enjoy a serene cruise on Lake Volta.',
    category: 'nature',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '6',
    name: 'Mole National Park Safari',
    regions: ['Savannah Region'],
    duration: '3 days / 2 nights',
    soloPrice: 650,
    groupPrice: 520,
    inclusions: ['Round-trip flight/transport', '2-night lodge stay', 'Game drives', 'Walking safari', 'Meals'],
    description: 'Spot elephants, antelopes, baboons, and over 300 bird species on foot and by 4x4 in Ghana\'s premier wildlife sanctuary, plus Larabanga Mosque.',
    category: 'safari',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '7',
    name: 'Kumasi Ashanti Kingdom Tour',
    regions: ['Ashanti Region'],
    duration: '2 days / 1 night',
    soloPrice: 350,
    groupPrice: 280,
    inclusions: ['Transportation', 'Hotel stay', 'Palace & museum fees', 'Craft village tours'],
    description: 'Immerse yourself in Ashanti royalty at Manhyia Palace, explore Kejetia Market, and visit Bonwire Kente weaving and Ntonso Adinkra villages.',
    category: 'heritage',
    image: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '8',
    name: 'Nzulezo Stilt Village Adventure',
    regions: ['Western Region'],
    duration: '2 days / 1 night',
    soloPrice: 400,
    groupPrice: 330,
    inclusions: ['Transportation', 'Canoe ride', 'Hotel stay', 'Guided tour', 'Meals'],
    description: 'Paddle by dugout canoe across Lake Tadane to visit Nzulezo, the 500-year-old UNESCO-listed village built entirely on stilts over water.',
    category: 'culture',
    image: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '9',
    name: 'Ada Foah Estuary & Beach Retreat',
    regions: ['Greater Accra'],
    duration: '1 day',
    soloPrice: 160,
    groupPrice: 130,
    inclusions: ['Transportation', 'Boat cruise', 'Beach resort access', 'Lunch'],
    description: 'Relax where the Volta River meets the Atlantic Ocean. Enjoy kayaking, island hopping, and fresh seafood at Ada Foah.',
    category: 'nature',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '10',
    name: 'Shai Hills & Akosombo Dam',
    regions: ['Greater Accra', 'Eastern Region'],
    duration: '1 day',
    soloPrice: 145,
    groupPrice: 115,
    inclusions: ['Transportation', 'Reserve entry', 'Boat ride', 'Lunch'],
    description: 'Combine wildlife viewing and ancestral caves at Shai Hills Resource Reserve with a scenic boat ride near the Akosombo Dam.',
    category: 'safari',
    image: 'https://images.unsplash.com/photo-1534177616072-ef7dc120449d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '11',
    name: 'Detty December Cultural Festival',
    regions: ['Greater Accra', 'Central Region'],
    duration: '5 days / 4 nights',
    soloPrice: 1200,
    groupPrice: 950,
    inclusions: ['Airport pickup', '4-night hotel', 'Festival passes', 'City & heritage tours', 'Daily breakfast'],
    description: 'Celebrate Ghana\'s iconic December homecoming with curated concerts, Afrochella/AfroFuture vibes, beach parties, and heritage excursions.',
    category: 'calendar',
    date: 'December 26 - 30',
    currency: 'USD',
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '12',
    name: 'Panafest & Emancipation Day Pilgrimage',
    regions: ['Central Region', 'Greater Accra'],
    duration: '4 days / 3 nights',
    soloPrice: 890,
    groupPrice: 750,
    inclusions: ['Transportation', '3-night accommodation', 'Ceremony access', 'Door of Return', 'Meals'],
    description: 'Join the biennial Pan-African celebration of heritage, healing, and unity featuring candlelight processions at Cape Coast and Assin Manso.',
    category: 'calendar',
    date: 'July 28 - August 1',
    currency: 'USD',
    image: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=800&q=80'
  }
];

export const defaultSettings = {
  hero: {
    headline: 'Your Gateway to',
    highlight: 'Global Opportunities',
    subtitle: 'Expert guidance for international students, visa processing, flight booking, and memorable travel experiences.',
    tagline: '"Connecting you to the world"',
    backgroundImage: '/lovable-uploads/c22ee329-c37a-4295-944e-b52a4981ee44.png',
  },
  about: {
    title: 'About Denel Travel & Tour',
    paragraph1: 'We are your trusted partner in making global opportunities accessible. With years of experience in international travel consultancy, we specialize in student visa processing, travel arrangements, and tour services.',
    paragraph2: 'Our mission is to connect you to the world by providing expert guidance, personalized service, and comprehensive support throughout your journey.',
    image: '/lovable-uploads/c7c7b47b-a1b2-4126-8b11-328710edb068.png',
  },
  services: [
    {
      title: 'Student Visa Processing',
      description: 'Complete guidance for international student applications',
      features: ['Document preparation', 'Application submission', 'Interview coaching'],
    },
    {
      title: 'Visa Consultancy',
      description: 'Expert visa processing for all purposes',
      features: ['Tourist visas', 'Business visas', 'Work permits'],
    },
    {
      title: 'Flight Booking',
      description: 'Competitive flight booking services',
      features: ['Best prices', 'Flexible dates', 'Group bookings'],
    },
    {
      title: 'Tour Packages',
      description: 'Memorable travel experiences worldwide',
      features: ['Custom itineraries', 'Group tours', 'Solo adventures'],
    },
  ],
  team: [
    {
      name: 'Nelson Adbodjah',
      role: 'Founder & Lead Consultant',
      specialties: ['Visa Advisor', 'Flight & Logistics Coordinator'],
      description: "Years of experience in international travel consultancy and visa processing, ensuring every client's journey starts right.",
      image: '/lovable-uploads/8705df66-2479-4ad4-bdba-be773fa534f2.png',
    },
    {
      name: 'Dennis Aggrey Otoo',
      role: 'Operations Manager',
      specialties: ['Tech & Support Officer', 'Student Application Specialist'],
      description: "Drives backend operations, from tech support to ensuring every student's application is thoroughly and professionally handled.",
      image: '/lovable-uploads/babf70f3-2d38-4a3e-b4d1-45b81f1b1aa7.png',
    },
    {
      name: 'Oswald Mensah',
      role: 'Marketing & Social Media Manager',
      specialties: ['Digital Marketing', 'Public Engagement'],
      description: 'Manages public engagement, promotions, and outreach across digital platforms—ensuring Denel stays connected and visible.',
      image: '/lovable-uploads/e67c3271-ea48-42e8-bddc-114278c9283f.png',
    },
  ],
  contact: {
    phones: ['+233 50 946 8026', '+233 24 608 0189'],
    email: 'Dennelconsult@gmail.com',
    whatsappPrimary: '233203446999',
    whatsappSecondary: '233509468026',
    officeLines: ['Accra, Ghana', 'East Legon'],
    hoursLines: ['Mon - Fri: 9AM - 6PM', 'Sat: 10AM - 4PM'],
  },
};

export async function seedToursIfEmpty() {
  const { rows } = await pool.query('SELECT COUNT(*)::int AS count FROM tours');
  if (rows[0].count === 0) {
    for (const t of defaultTours) {
      await pool.query(
        `INSERT INTO tours (
          id, name, regions, duration, solo_price, group_price,
          inclusions, description, category, image, date, currency, itinerary, highlights
        ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)
        ON CONFLICT (id) DO NOTHING`,
        [
          t.id,
          t.name,
          JSON.stringify(t.regions || []),
          t.duration,
          t.soloPrice,
          t.groupPrice,
          JSON.stringify(t.inclusions || []),
          t.description,
          t.category,
          t.image,
          t.date || null,
          t.currency || null,
          t.itinerary ? JSON.stringify(t.itinerary) : null,
          t.highlights ? JSON.stringify(t.highlights) : null,
        ]
      );
    }
    console.log(`Seeded ${defaultTours.length} default tours.`);
  }

  for (const [key, value] of Object.entries(defaultSettings)) {
    await pool.query(
      `INSERT INTO site_settings (key, value)
       VALUES ($1, $2::jsonb)
       ON CONFLICT (key) DO NOTHING`,
      [key, JSON.stringify(value)]
    );
  }
}
