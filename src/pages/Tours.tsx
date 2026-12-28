
import { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { TourFilters } from '@/components/tours/TourFilters';
import { TourPackageCard } from '@/components/tours/TourPackageCard';
import { useTours } from '@/hooks/useTours';
import { useSiteSettings } from '@/hooks/useSiteSettings';
import SEO from '@/components/SEO';

const Tours = () => {
  const { tours } = useTours();
  const { settings } = useSiteSettings();
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const filters = [
    { id: 'all', label: 'All Tours' },
    { id: 'calendar', label: '📅 Calendar Events' },
    { id: 'heritage', label: 'Heritage' },
    { id: 'nature', label: 'Nature' },
    { id: 'safari', label: 'Safari' },
    { id: 'culture', label: 'Culture' },
    { id: 'one-day', label: 'One Day' },
    { id: 'multi-day', label: 'Multi-Day' }
  ];

  const filteredPackages = tours.filter(pkg => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'one-day') return pkg.duration.includes('day') && !pkg.duration.includes('night');
    if (selectedFilter === 'multi-day') return pkg.duration.includes('night');
    return pkg.category === selectedFilter;
  });

  const handleBooking = (packageName: string) => {
    const whatsappMessage = `Hi! I'm interested in booking the "${packageName}" tour package. Could you please provide more details and availability?`;
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappNumber = settings.contact.whatsappPrimary || '233203446999';
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO 
        title="Tour Packages - Denel Travel and Tour"
        description="Discover Ghana's rich heritage, stunning nature, and vibrant culture with our carefully crafted tour packages. Cape Coast Castle, Kakum National Park, Mole Safari and more."
        keywords="Ghana tours, Cape Coast Castle, Kakum National Park, Mole National Park, heritage tours, safari tours, Elmina Castle, Volta Lake cruise"
        url="https://deneltravelandtour.com/tours"
      />
      <Navigation />
      
      <div className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Tour Packages</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover Ghana's rich heritage, stunning nature, and vibrant culture with our carefully crafted tour packages
            </p>
          </div>

          {/* Filters */}
          <TourFilters
            filters={filters}
            selectedFilter={selectedFilter}
            onFilterChange={setSelectedFilter}
          />

          {/* Tour Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPackages.map((pkg) => (
              <TourPackageCard
                key={pkg.id}
                tour={pkg}
                onBooking={handleBooking}
              />
            ))}
          </div>

          {/* Booking Information */}
          <div className="mt-16 bg-white p-8 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold mb-4">Booking Information</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-2">Cancellation Policy</h4>
                <p className="text-gray-600 text-sm">Free cancellation up to 24 hours prior to tour departure</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Pick-up Locations</h4>
                <p className="text-gray-600 text-sm">Accra Mall, major hotels, or custom location (additional fee may apply)</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Payment Options</h4>
                <p className="text-gray-600 text-sm">Mobile Money, Bank Transfer, Cash on pickup</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Add-on Services</h4>
                <p className="text-gray-600 text-sm">"Door of Return" ceremony, traditional naming ceremony, premium accommodations</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Tours;
