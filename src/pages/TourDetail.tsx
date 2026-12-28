import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Clock, MapPin, CheckCircle2, ArrowLeft, Calendar, Users, Star, CreditCard } from 'lucide-react';
import { TourPackage } from '@/types/tour';
import { apiFetch } from '@/lib/api';
import { useCurrency } from '@/contexts/CurrencyContext';
import { useSiteSettings } from '@/hooks/useSiteSettings';
import { useToast } from '@/hooks/use-toast';

interface Review {
  id: number;
  customer_name: string;
  rating: number;
  comment: string;
  created_at: string;
}

declare global {
  interface Window {
    PaystackPop?: {
      setup: (opts: Record<string, unknown>) => { openIframe: () => void };
    };
  }
}

const TourDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [tour, setTour] = useState<TourPackage | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState<string>('');
  const [reviews, setReviews] = useState<Review[]>([]);

  const [guests, setGuests] = useState(1);
  const [travelDate, setTravelDate] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  const [revName, setRevName] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');
  const [revSubmitting, setRevSubmitting] = useState(false);

  const { currency, formatPrice, convertPrice } = useCurrency();
  const { settings } = useSiteSettings();
  const { toast } = useToast();

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    apiFetch<TourPackage>(`/api/tours/${encodeURIComponent(id)}`)
      .then((data) => {
        setTour(data);
        setActiveImage(data.image);
      })
      .catch(() => setTour(null))
      .finally(() => setLoading(false));

    apiFetch<Review[]>(`/api/reviews?tourId=${encodeURIComponent(id)}`)
      .then(setReviews)
      .catch(() => {});
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="pt-28 pb-16 text-center text-muted-foreground">Loading tour details...</div>
        <Footer />
      </div>
    );
  }

  if (!tour) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="pt-28 pb-16 text-center space-y-4">
          <h1 className="text-2xl font-bold">Tour not found</h1>
          <Button asChild>
            <Link to="/tours">Back to All Tours</Link>
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  const isGroup = guests >= 2;
  const unitPriceUsd = isGroup ? tour.groupPrice : tour.soloPrice;
  const totalUsd = unitPriceUsd * guests;
  const galleryImages = [tour.image, ...(tour.gallery || [])].filter(Boolean);

  const handleBook = async (paymentMethod: 'paystack' | 'pay_later') => {
    if (!customerName || !customerEmail || !customerPhone) {
      toast({ title: 'Please fill in your name, email, and phone', variant: 'destructive' });
      return;
    }

    setSubmitting(true);
    try {
      const booking = await apiFetch<{ reference: string }>('/api/bookings', {
        method: 'POST',
        body: JSON.stringify({
          tourId: tour.id,
          tourName: tour.name,
          customerName,
          customerEmail,
          customerPhone,
          travelDate,
          guests,
          bookingType: isGroup ? 'group' : 'solo',
          currency,
          amount: convertPrice(totalUsd),
          paymentMethod,
          notes,
        }),
      });

      if (paymentMethod === 'paystack' && settings.payments?.paystackEnabled && settings.payments?.paystackPublicKey) {
        const scriptId = 'paystack-inline-js';
        const openPaystack = () => {
          if (!window.PaystackPop) return;
          const handler = window.PaystackPop.setup({
            key: settings.payments?.paystackPublicKey,
            email: customerEmail,
            amount: convertPrice(totalUsd) * 100,
            currency: currency === 'GHS' ? 'GHS' : 'USD',
            ref: booking.reference,
            callback: async () => {
              await apiFetch('/api/bookings/verify-paystack', {
                method: 'POST',
                body: JSON.stringify({ reference: booking.reference }),
              }).catch(() => {});
              setBookingRef(booking.reference);
              toast({ title: 'Payment Confirmed!', description: `Booking Ref: ${booking.reference}` });
            },
            onClose: () => {
              setBookingRef(booking.reference);
              toast({ title: 'Reservation Saved', description: `Ref: ${booking.reference} (Payment pending)` });
            },
          });
          handler.openIframe();
        };

        if (!document.getElementById(scriptId)) {
          const s = document.createElement('script');
          s.id = scriptId;
          s.src = 'https://js.paystack.co/v1/inline.js';
          s.onload = openPaystack;
          document.body.appendChild(s);
        } else {
          openPaystack();
        }
      } else {
        setBookingRef(booking.reference);
        toast({ title: 'Booking Received!', description: `Reference: ${booking.reference}` });
        const msg = `Hi! I just reserved "${tour.name}" (${guests} guest(s), Date: ${travelDate || 'Flexible'}, Total: ${formatPrice(totalUsd)}). Ref: ${booking.reference}`;
        const wa = settings.contact.whatsappPrimary || '233203446999';
        window.open(`https://wa.me/${wa}?text=${encodeURIComponent(msg)}`, '_blank');
      }
    } catch (err) {
      toast({
        title: 'Booking failed',
        description: err instanceof Error ? err.message : 'Please try again',
        variant: 'destructive',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRevSubmitting(true);
    try {
      await apiFetch('/api/reviews', {
        method: 'POST',
        body: JSON.stringify({
          tourId: tour.id,
          tourName: tour.name,
          customerName: revName,
          rating: revRating,
          comment: revComment,
        }),
      });
      toast({ title: 'Review submitted!', description: 'It will appear once approved by our team.' });
      setRevName('');
      setRevComment('');
    } catch {
      toast({ title: 'Could not submit review', variant: 'destructive' });
    } finally {
      setRevSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO
        title={`${tour.name} - Denel Travel and Tour`}
        description={tour.description}
        image={tour.image}
        url={`https://denneltravelandtour.com/tours/${tour.id}`}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'TouristTrip',
          name: tour.name,
          description: tour.description,
          image: tour.image,
          touristType: 'Sightseeing, Cultural, Safari',
          offers: {
            '@type': 'Offer',
            price: tour.soloPrice,
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
          },
        }}
      />
      <Navigation />

      <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Button variant="ghost" asChild>
          <Link to="/tours">
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to Tour Packages
          </Link>
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left 2 columns: Gallery, Details, Itinerary, Reviews */}
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-3">
              <div className="rounded-xl overflow-hidden shadow-md h-80 sm:h-[420px] bg-gray-200">
                <img src={activeImage || tour.image} alt={tour.name} className="w-full h-full object-cover" />
              </div>
              {galleryImages.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-1">
                  {galleryImages.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(img)}
                      className={`h-20 w-28 rounded-lg overflow-hidden border-2 shrink-0 ${
                        activeImage === img ? 'border-primary' : 'border-transparent'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Badge className="capitalize">{tour.category}</Badge>
                {tour.date && (
                  <Badge variant="outline">
                    <Calendar className="h-3 w-3 mr-1" /> {tour.date}
                  </Badge>
                )}
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">{tour.name}</h1>
              <div className="flex flex-wrap gap-6 text-sm text-gray-600">
                <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-primary" /> {tour.duration}</span>
                <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-primary" /> {tour.regions.join(', ')}</span>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg">{tour.description}</p>
            </div>

            {tour.highlights && tour.highlights.length > 0 && (
              <Card>
                <CardHeader><CardTitle>Tour Highlights</CardTitle></CardHeader>
                <CardContent className="grid sm:grid-cols-2 gap-3">
                  {tour.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader><CardTitle>What's Included</CardTitle></CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {tour.inclusions.map((inc, i) => (
                  <Badge key={i} variant="secondary" className="text-sm py-1 px-3">{inc}</Badge>
                ))}
              </CardContent>
            </Card>

            {tour.itinerary && tour.itinerary.length > 0 && (
              <Card>
                <CardHeader><CardTitle>Day-by-Day Itinerary</CardTitle></CardHeader>
                <CardContent className="space-y-6">
                  {tour.itinerary.map((day, idx) => (
                    <div key={idx} className="space-y-3">
                      {day.day && <h3 className="font-bold text-lg text-primary">{day.day}</h3>}
                      <div className="border-l-2 border-primary/30 pl-4 space-y-3">
                        {day.items.map((item, j) => (
                          <div key={j} className="flex gap-4 text-sm">
                            <span className="font-mono font-semibold text-primary min-w-[80px]">{item.time}</span>
                            <span className="text-gray-700">{item.activity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Reviews */}
            <Card>
              <CardHeader>
                <CardTitle>Traveler Reviews</CardTitle>
                <CardDescription>Verified feedback from our guests</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {reviews.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No reviews yet. Be the first to review this tour!</p>
                ) : (
                  <div className="space-y-4">
                    {reviews.map((r) => (
                      <div key={r.id} className="border-b pb-4 last:border-0">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold">{r.customer_name}</span>
                          <div className="flex text-yellow-500">
                            {Array.from({ length: r.rating }).map((_, idx) => (
                              <Star key={idx} className="h-4 w-4 fill-current" />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-gray-600">{r.comment}</p>
                      </div>
                    ))}
                  </div>
                )}

                <form onSubmit={handleReviewSubmit} className="pt-4 border-t space-y-3">
                  <h4 className="font-semibold text-sm">Leave a Review</h4>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <Input placeholder="Your Name" value={revName} onChange={(e) => setRevName(e.target.value)} required />
                    <Input
                      type="number"
                      min={1}
                      max={5}
                      value={revRating}
                      onChange={(e) => setRevRating(Number(e.target.value))}
                      placeholder="Rating (1-5)"
                    />
                  </div>
                  <Textarea placeholder="Share your experience..." value={revComment} onChange={(e) => setRevComment(e.target.value)} required />
                  <Button type="submit" size="sm" disabled={revSubmitting}>
                    {revSubmitting ? 'Submitting...' : 'Submit Review'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Booking & Payment Calculator */}
          <div>
            <Card className="sticky top-24 shadow-lg">
              <CardHeader>
                <CardTitle>Book This Experience</CardTitle>
                <CardDescription>Instant reservation &amp; flexible payment</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {bookingRef ? (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg space-y-2 text-center">
                    <CheckCircle2 className="h-10 w-10 text-green-600 mx-auto" />
                    <h3 className="font-bold text-green-900">Booking Recorded!</h3>
                    <p className="text-sm text-green-800">Reference: <strong>{bookingRef}</strong></p>
                    <Button variant="outline" size="sm" onClick={() => setBookingRef(null)}>Book Another</Button>
                  </div>
                ) : (
                  <>
                    <div className="bg-muted p-4 rounded-lg space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Rate ({isGroup ? 'Group Rate' : 'Solo Rate'}):</span>
                        <span className="font-semibold">{formatPrice(unitPriceUsd)} / person</span>
                      </div>
                      <div className="flex justify-between text-lg font-bold border-t pt-2">
                        <span>Total ({guests} {guests === 1 ? 'Guest' : 'Guests'}):</span>
                        <span className="text-primary">{formatPrice(totalUsd)}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label className="flex items-center gap-1"><Users className="h-3 w-3" /> Guests</Label>
                        <Input
                          type="number"
                          min={1}
                          max={50}
                          value={guests}
                          onChange={(e) => setGuests(Math.max(1, Number(e.target.value) || 1))}
                        />
                      </div>
                      <div>
                        <Label>Preferred Date</Label>
                        <Input type="date" value={travelDate} onChange={(e) => setTravelDate(e.target.value)} />
                      </div>
                    </div>

                    <div>
                      <Label>Full Name</Label>
                      <Input value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Kwame Mensah" />
                    </div>
                    <div>
                      <Label>Email</Label>
                      <Input type="email" value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} placeholder="you@example.com" />
                    </div>
                    <div>
                      <Label>Phone / WhatsApp</Label>
                      <Input value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} placeholder="+233 20 000 0000" />
                    </div>
                    <div>
                      <Label>Pickup Location / Special Notes</Label>
                      <Textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Hotel name or Accra Mall" />
                    </div>

                    {settings.payments?.paystackEnabled && settings.payments?.paystackPublicKey && (
                      <Button className="w-full" disabled={submitting} onClick={() => handleBook('paystack')}>
                        <CreditCard className="h-4 w-4 mr-2" />
                        Pay Now ({formatPrice(totalUsd)})
                      </Button>
                    )}

                    <Button
                      className="w-full"
                      variant={settings.payments?.paystackEnabled ? 'outline' : 'default'}
                      disabled={submitting}
                      onClick={() => handleBook('pay_later')}
                    >
                      {submitting ? 'Submitting...' : 'Reserve & Confirm via WhatsApp'}
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default TourDetail;
