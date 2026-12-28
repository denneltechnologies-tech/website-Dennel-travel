import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';
import { apiFetch } from '@/lib/api';

interface Review {
  id: number;
  tour_name?: string;
  customer_name: string;
  rating: number;
  comment: string;
}

const ReviewsSection = () => {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    apiFetch<Review[]>('/api/reviews')
      .then((data) => setReviews(data.slice(0, 6)))
      .catch(() => {});
  }, []);

  if (reviews.length === 0) return null;

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Traveler Testimonials</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from students, families, and travelers who explored the world with us
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <Card key={r.id} className="shadow-md border-0">
              <CardContent className="p-6 space-y-4">
                <div className="flex text-yellow-500">
                  {Array.from({ length: r.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">"{r.comment}"</p>
                <div className="pt-2 border-t">
                  <p className="font-semibold text-gray-900">{r.customer_name}</p>
                  {r.tour_name && <p className="text-xs text-primary">{r.tour_name}</p>}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
