import { useState, useEffect, useCallback } from 'react';
import { apiFetch } from '@/lib/api';

export interface HeroSettings {
  headline: string;
  highlight: string;
  subtitle: string;
  tagline: string;
  backgroundImage: string;
}

export interface AboutSettings {
  title: string;
  paragraph1: string;
  paragraph2: string;
  image: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  features: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  specialties: string[];
  description: string;
  image: string;
}

export interface ContactSettings {
  phones: string[];
  email: string;
  whatsappPrimary: string;
  whatsappSecondary: string;
  officeLines: string[];
  hoursLines: string[];
}

export interface CurrencySettings {
  base: string;
  rates: Record<string, number>;
}

export interface PaymentSettings {
  paystackPublicKey: string;
  paystackEnabled: boolean;
}

export interface SeoSettings {
  googleSiteVerification?: string;
}

export interface SiteSettings {
  hero: HeroSettings;
  about: AboutSettings;
  services: ServiceItem[];
  team: TeamMember[];
  contact: ContactSettings;
  currencies?: CurrencySettings;
  payments?: PaymentSettings;
  seo?: SeoSettings;
}

export const defaultSiteSettings: SiteSettings = {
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
    rates: { USD: 1, GHS: 15.5, EUR: 0.92, GBP: 0.79 },
  },
  payments: {
    paystackPublicKey: '',
    paystackEnabled: false,
  },
};

export const useSiteSettings = () => {
  const [settings, setSettings] = useState<SiteSettings>(defaultSiteSettings);
  const [loading, setLoading] = useState(true);

  const fetchSettings = useCallback(async () => {
    try {
      setLoading(true);
      const data = await apiFetch<SiteSettings>('/api/settings');
      setSettings(data);
    } catch (err) {
      console.error('Failed to load site settings, using defaults:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const updateSettings = async (updates: Partial<SiteSettings>) => {
    const updated = await apiFetch<SiteSettings>('/api/settings', {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    setSettings(updated);
    return updated;
  };

  return { settings, loading, refreshSettings: fetchSettings, updateSettings };
};
