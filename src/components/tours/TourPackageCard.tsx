
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, MapPin, ChevronDown, ChevronUp, Calendar, List } from 'lucide-react';
import { TourPackage } from '@/types/tour';
import { useCurrency } from '@/contexts/CurrencyContext';

interface TourPackageCardProps {
  tour: TourPackage;
  onBooking: (packageName: string) => void;
}

export const TourPackageCard = ({ tour, onBooking }: TourPackageCardProps) => {
  const [showAllRegions, setShowAllRegions] = useState(false);
  const [showAllInclusions, setShowAllInclusions] = useState(false);
  const [showItinerary, setShowItinerary] = useState(false);
  const { formatPrice } = useCurrency();

  const isCalendar = tour.category === 'calendar';

  return (
    <Card className="hover:shadow-lg transition-shadow overflow-hidden">
      {/* Tour Image */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={tour.image} 
          alt={tour.name}
          className="w-full h-full object-cover transition-transform hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-2 right-2 flex gap-1">
          {isCalendar && tour.date && (
            <Badge className="bg-primary text-primary-foreground">
              <Calendar className="h-3 w-3 mr-1" />
              {tour.date}
            </Badge>
          )}
          <Badge variant="secondary" className="capitalize">
            {isCalendar ? 'Event' : tour.category}
          </Badge>
        </div>
      </div>

      <CardHeader>
        <CardTitle className="text-lg">{tour.name}</CardTitle>
        <p className="text-sm text-muted-foreground">{tour.description}</p>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Duration and Sites */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{tour.duration}</span>
          </div>
          <div className="flex items-start space-x-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 mt-0.5" />
            <div className="flex-1">
              {showAllRegions ? (
                <>
                  {tour.regions.map((region, index) => (
                    <div key={index}>{region}</div>
                  ))}
                  {tour.regions.length > 2 && (
                    <button
                      onClick={() => setShowAllRegions(false)}
                      className="flex items-center text-xs text-primary hover:text-primary/80 mt-1"
                    >
                      <ChevronUp className="h-3 w-3 mr-1" />
                      Show less
                    </button>
                  )}
                </>
              ) : (
                <>
                  {tour.regions.slice(0, 2).map((region, index) => (
                    <div key={index}>{region}</div>
                  ))}
                  {tour.regions.length > 2 && (
                    <button
                      onClick={() => setShowAllRegions(true)}
                      className="flex items-center text-xs text-primary hover:text-primary/80 mt-1"
                    >
                      <ChevronDown className="h-3 w-3 mr-1" />
                      +{tour.regions.length - 2} more sites
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        {/* Highlights for calendar tours */}
        {isCalendar && tour.highlights && (
          <div>
            <p className="text-sm font-medium mb-2">Highlights:</p>
            <ul className="text-xs text-muted-foreground space-y-1">
              {tour.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="text-primary mt-0.5">✦</span> {h}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Pricing */}
        <div className="bg-muted p-3 rounded-lg">
          {isCalendar ? (
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Per Person:</span>
              <span className="font-bold text-lg text-primary">{formatPrice(tour.soloPrice)}</span>
            </div>
          ) : (
            <>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm text-muted-foreground">Solo Price:</span>
                <span className="font-semibold">{formatPrice(tour.soloPrice)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Group (2-5 ppl):</span>
                <span className="font-semibold text-secondary">{formatPrice(tour.groupPrice)}</span>
              </div>
            </>
          )}
        </div>

        {/* Inclusions */}
        <div>
          <p className="text-sm font-medium mb-2">Includes:</p>
          <div className="flex flex-wrap gap-1">
            {showAllInclusions ? (
              <>
                {tour.inclusions.map((inclusion, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {inclusion}
                  </Badge>
                ))}
                {tour.inclusions.length > 3 && (
                  <button
                    onClick={() => setShowAllInclusions(false)}
                    className="flex items-center text-xs text-primary hover:text-primary/80"
                  >
                    <ChevronUp className="h-3 w-3 mr-1" />
                    Show less
                  </button>
                )}
              </>
            ) : (
              <>
                {tour.inclusions.slice(0, 3).map((inclusion, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {inclusion}
                  </Badge>
                ))}
                {tour.inclusions.length > 3 && (
                  <button
                    onClick={() => setShowAllInclusions(true)}
                    className="flex items-center text-xs text-primary hover:text-primary/80"
                  >
                    <ChevronDown className="h-3 w-3 mr-1" />
                    +{tour.inclusions.length - 3} more
                  </button>
                )}
              </>
            )}
          </div>
        </div>

        {/* Itinerary toggle for calendar tours */}
        {tour.itinerary && (
          <div>
            <button
              onClick={() => setShowItinerary(!showItinerary)}
              className="flex items-center text-sm font-medium text-primary hover:text-primary/80 w-full"
            >
              <List className="h-4 w-4 mr-2" />
              {showItinerary ? 'Hide' : 'View'} Itinerary
              {showItinerary ? <ChevronUp className="h-4 w-4 ml-auto" /> : <ChevronDown className="h-4 w-4 ml-auto" />}
            </button>
            {showItinerary && (
              <div className="mt-3 space-y-4">
                {tour.itinerary.map((day, dayIndex) => (
                  <div key={dayIndex}>
                    {day.day && <p className="text-sm font-semibold text-foreground mb-2">{day.day}</p>}
                    <div className="space-y-1.5 border-l-2 border-primary/30 pl-3">
                      {day.items.map((item, i) => (
                        <div key={i} className="flex gap-2 text-xs">
                          <span className="font-mono text-primary whitespace-nowrap min-w-[70px]">{item.time}</span>
                          <span className="text-muted-foreground">{item.activity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Book / Details Buttons */}
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" asChild className="w-full">
            <Link to={`/tours/${tour.id}`}>View Details</Link>
          </Button>
          <Button className="w-full" onClick={() => onBooking(tour.name)}>
            Quick WhatsApp
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
