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
    image: 'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=800&q=80',
    highlights: ['Cape Coast Castle UNESCO Tour', 'Elmina Castle & St. George\'s Fort', 'Local Coastal Lunch'],
    itinerary: [
      { day: 'Day 1', items: [{ time: '07:00 AM', activity: 'Pick-up from Accra and scenic drive along the coast' }, { time: '10:00 AM', activity: 'Guided tour of Cape Coast Castle & Museum' }, { time: '01:00 PM', activity: 'Oceanfront lunch in Elmina' }, { time: '02:30 PM', activity: 'Elmina Castle & historic fishing harbor walk' }, { time: '05:00 PM', activity: 'Return journey to Accra' }] }
    ]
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
    image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=800&q=80',
    highlights: ['7-bridge Rainforest Canopy Walkway', 'Cape Coast Castle Heritage Tour', 'Rainforest Nature Hike'],
    itinerary: [
      { day: 'Day 1', items: [{ time: '06:30 AM', activity: 'Depart Accra for Central Region' }, { time: '09:30 AM', activity: 'Kakum National Park Canopy Walkway' }, { time: '12:30 PM', activity: 'Lunch at Hans Cottage Botel' }, { time: '02:00 PM', activity: 'Cape Coast Castle guided tour' }, { time: '05:00 PM', activity: 'Depart for Accra' }] }
    ]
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
  currencies: {
    base: 'USD',
    rates: {
      USD: 1,
      GHS: 15.5,
      EUR: 0.92,
      GBP: 0.79,
    },
  },
  payments: {
    paystackPublicKey: '',
    paystackEnabled: false,
  },
};

const defaultReviews = [
  {
    tour_id: '1',
    tour_name: 'Cape Coast & Elmina Heritage Tour',
    customer_name: 'Kwame Boateng',
    rating: 5,
    comment: 'An unforgettable cultural and historical experience. Our guide was knowledgeable and the transport was punctual and comfortable.',
    approved: true,
  },
  {
    tour_id: '6',
    tour_name: 'Mole National Park Safari',
    customer_name: 'Sarah Jenkins',
    rating: 5,
    comment: 'Seeing elephants up close on the walking safari was magical! Denel handled our flights, lodge, and game drives seamlessly.',
    approved: true,
  },
  {
    tour_id: null,
    tour_name: 'Student Visa Processing',
    customer_name: 'Abena Mensah',
    rating: 5,
    comment: 'They guided me through every step of my UK student visa application and interview prep. Approved on the first try!',
    approved: true,
  },
];

const defaultPosts = [
  {
    title: 'First-Time Visitor Guide to Ghana: Visas, Packing & Must-See Sites',
    slug: 'first-time-visitor-guide-ghana',
    excerpt: 'Everything you need to know before landing in Accra — from Yellow Fever vaccination and visa requirements to currency tips and top heritage sites.',
    content: `Planning your first trip to Ghana? Whether you are visiting for Detty December, Panafest, or a private safari at Mole National Park, proper preparation makes all the difference.\n\n1. Entry Requirements: Most visitors require a valid passport (at least 6 months validity), a Ghanaian tourist visa, and an International Certificate of Vaccination for Yellow Fever.\n\n2. Currency & Payments: The local currency is the Ghana Cedi (GHS). Mobile Money (MTN MoMo) and cards are widely accepted in Accra, though carrying some cash for local markets is helpful.\n\n3. Top Experiences: Don't miss Cape Coast & Elmina Castles, Kakum National Park's canopy walkway, Aburi Botanical Gardens, and a vibrant city tour of Jamestown and Kwame Nkrumah Memorial Park.`,
    cover_image: 'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1000&q=80',
    category: 'Travel Guide',
    published: true,
  },
  {
    title: '2026 International Student Visa Checklist: Documents You Need',
    slug: 'student-visa-checklist-2026',
    excerpt: 'Avoid common visa delays with our step-by-step document checklist for UK, US, Canada, and European university admissions.',
    content: `Securing a student visa starts months before your embassy appointment. Here is our essential checklist:\n\n- Valid international passport\n- Official Offer Letter / CAS / I-20 from your institution\n- Academic transcripts and degree certificates\n- Proof of financial support (bank statements or scholarship letter)\n- Statement of Purpose (SOP) and interview preparation\n\nNeed personalized coaching? Book a consultation with our Student Visa team in East Legon, Accra, or via WhatsApp.`,
    cover_image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1000&q=80',
    category: 'Visa Tips',
    published: true,
  },
];

export async function seedToursIfEmpty() {
  const { rows } = await pool.query('SELECT COUNT(*)::int AS count FROM tours');
  if (rows[0].count === 0) {
    for (const t of defaultTours) {
      await pool.query(
        `INSERT INTO tours (
          id, name, regions, duration, solo_price, group_price,
          inclusions, description, category, image, gallery, date, currency, itinerary, highlights
        ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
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
          JSON.stringify(t.gallery || []),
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

  const revCount = await pool.query('SELECT COUNT(*)::int AS count FROM reviews');
  if (revCount.rows[0].count === 0) {
    for (const r of defaultReviews) {
      await pool.query(
        `INSERT INTO reviews (tour_id, tour_name, customer_name, rating, comment, approved)
         VALUES ($1,$2,$3,$4,$5,$6)`,
        [r.tour_id, r.tour_name, r.customer_name, r.rating, r.comment, r.approved]
      );
    }
  }

  const postCount = await pool.query('SELECT COUNT(*)::int AS count FROM posts');
  if (postCount.rows[0].count === 0) {
    for (const p of defaultPosts) {
      await pool.query(
        `INSERT INTO posts (title, slug, excerpt, content, cover_image, category, published)
         VALUES ($1,$2,$3,$4,$5,$6,$7) ON CONFLICT (slug) DO NOTHING`,
        [p.title, p.slug, p.excerpt, p.content, p.cover_image, p.category, p.published]
      );
    }
  }
}
