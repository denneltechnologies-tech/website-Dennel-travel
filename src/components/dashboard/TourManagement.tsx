
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  MapPin, 
  Users, 
  Calendar, 
  Star,
  Eye,
  Edit,
  Percent,
  Package
} from 'lucide-react';

const TourManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const tours = [
    {
      id: 'T001',
      name: 'Dubai Adventure Package',
      type: 'Group Tour',
      duration: '7 Days / 6 Nights',
      price: '$2,890',
      discountPrice: '$2,490',
      participants: 12,
      maxParticipants: 20,
      rating: 4.8,
      status: 'Active',
      season: 'Winter',
      includes: ['Hotel', 'Meals', 'Transport', 'Guide'],
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
    },
    {
      id: 'T002',
      name: 'European Cultural Tour',
      type: 'Cultural',
      duration: '14 Days / 13 Nights',
      price: '$4,500',
      discountPrice: null,
      participants: 8,
      maxParticipants: 15,
      rating: 4.9,
      status: 'Active',
      season: 'Summer',
      includes: ['Hotel', 'Transport', 'Guide', 'Museum Tickets'],
      image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
    },
    {
      id: 'T003',
      name: 'Safari Adventure Kenya',
      type: 'Adventure',
      duration: '5 Days / 4 Nights',
      price: '$1,890',
      discountPrice: '$1,690',
      participants: 6,
      maxParticipants: 12,
      rating: 4.7,
      status: 'Seasonal',
      season: 'Dry Season',
      includes: ['Lodge', 'All Meals', 'Game Drives', 'Guide'],
      image: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Tour & Package Management</h2>
          <p className="text-gray-600">Create and manage custom travel experiences</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Package className="h-4 w-4 mr-2" />
          Create Tour Package
        </Button>
      </div>

      {/* Tour Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <MapPin className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">45</p>
                <p className="text-sm text-gray-600">Active Tours</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Users className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-2xl font-bold">234</p>
                <p className="text-sm text-gray-600">Total Bookings</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Star className="h-8 w-8 text-yellow-600" />
              <div>
                <p className="text-2xl font-bold">4.8</p>
                <p className="text-sm text-gray-600">Avg Rating</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Percent className="h-8 w-8 text-purple-600" />
              <div>
                <p className="text-2xl font-bold">15</p>
                <p className="text-sm text-gray-600">Active Promos</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Featured Tour Categories */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <img 
              src="https://images.unsplash.com/photo-1469041797191-50ace28483c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
              alt="Adventure Tours"
              className="w-full h-40 object-cover rounded-lg mb-4"
            />
            <h3 className="font-semibold text-gray-900 mb-2">Adventure Tours</h3>
            <p className="text-sm text-gray-600 mb-4">Exciting outdoor experiences and wildlife encounters</p>
            <Badge variant="secondary">12 Active Tours</Badge>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <img 
              src="https://images.unsplash.com/photo-1467269204594-9661b134dd2b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
              alt="Cultural Tours"
              className="w-full h-40 object-cover rounded-lg mb-4"
            />
            <h3 className="font-semibold text-gray-900 mb-2">Cultural Tours</h3>
            <p className="text-sm text-gray-600 mb-4">Immerse in local traditions, history, and heritage</p>
            <Badge variant="secondary">18 Active Tours</Badge>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <img 
              src="https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
              alt="Nature Tours"
              className="w-full h-40 object-cover rounded-lg mb-4"
            />
            <h3 className="font-semibold text-gray-900 mb-2">Nature & Scenic</h3>
            <p className="text-sm text-gray-600 mb-4">Beautiful landscapes and natural wonders</p>
            <Badge variant="secondary">15 Active Tours</Badge>
          </CardContent>
        </Card>
      </div>

      {/* Tour Packages List */}
      <Card>
        <CardHeader>
          <CardTitle>Tour Packages</CardTitle>
          <CardDescription>Manage tour packages, pricing, and availability</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {tours.map((tour) => (
              <div key={tour.id} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                  {/* Tour Image */}
                  <div className="lg:col-span-1">
                    <img 
                      src={tour.image}
                      alt={tour.name}
                      className="w-full h-48 lg:h-32 object-cover rounded-lg"
                    />
                  </div>

                  {/* Tour Details */}
                  <div className="lg:col-span-2">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{tour.name}</h3>
                      <Badge variant={tour.status === 'Active' ? 'default' : 'secondary'}>
                        {tour.status}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-3">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>{tour.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="h-3 w-3" />
                        <span>{tour.participants}/{tour.maxParticipants} participants</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="h-3 w-3 text-yellow-500" />
                        <span>{tour.rating} rating</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-3 w-3" />
                        <span>{tour.type}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-3">
                      {tour.includes.map((item, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Pricing and Actions */}
                  <div className="lg:col-span-1">
                    <div className="text-right mb-4">
                      {tour.discountPrice ? (
                        <div>
                          <p className="text-lg font-bold text-primary">{tour.discountPrice}</p>
                          <p className="text-sm text-gray-500 line-through">{tour.price}</p>
                          <Badge variant="destructive" className="text-xs">Sale</Badge>
                        </div>
                      ) : (
                        <p className="text-lg font-bold text-primary">{tour.price}</p>
                      )}
                    </div>
                    
                    <div className="flex flex-col space-y-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4 mr-2" />
                        Edit Package
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TourManagement;
