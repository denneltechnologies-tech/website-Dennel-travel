
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Calendar, 
  Plane, 
  Hotel, 
  MapPin, 
  Clock, 
  DollarSign,
  Search,
  Plus,
  Filter
} from 'lucide-react';

const BookingSystem = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const bookings = [
    {
      id: 'BK001',
      customer: 'John Doe',
      type: 'Flight',
      service: 'Accra to London',
      date: '2024-05-15',
      returnDate: '2024-05-25',
      status: 'Confirmed',
      amount: '$1,250',
      airline: 'British Airways',
      bookingDate: '2024-04-10'
    },
    {
      id: 'BK002',
      customer: 'Sarah Smith',
      type: 'Tour Package',
      service: 'Dubai Adventure Tour',
      date: '2024-06-01',
      returnDate: '2024-06-07',
      status: 'Pending',
      amount: '$2,890',
      airline: 'Emirates',
      bookingDate: '2024-04-15'
    },
    {
      id: 'BK003',
      customer: 'Mike Johnson',
      type: 'Hotel',
      service: 'Marriott Hotel London',
      date: '2024-05-15',
      returnDate: '2024-05-20',
      status: 'Confirmed',
      amount: '$890',
      airline: '-',
      bookingDate: '2024-04-12'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Booking & Reservation System</h2>
          <p className="text-gray-600">Manage flights, hotels, and tour bookings in real-time</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Plus className="h-4 w-4 mr-2" />
          New Booking
        </Button>
      </div>

      {/* Booking Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Plane className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">234</p>
                <p className="text-sm text-gray-600">Flight Bookings</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Hotel className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-2xl font-bold">89</p>
                <p className="text-sm text-gray-600">Hotel Bookings</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <MapPin className="h-8 w-8 text-purple-600" />
              <div>
                <p className="text-2xl font-bold">45</p>
                <p className="text-sm text-gray-600">Tour Packages</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-8 w-8 text-orange-600" />
              <div>
                <p className="text-2xl font-bold">$125K</p>
                <p className="text-sm text-gray-600">Total Revenue</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search bookings by customer or booking ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline">Export</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Booking Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <Plane className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="font-semibold text-gray-900 mb-2">Book Flight</h3>
            <p className="text-sm text-gray-600 mb-4">Search and book domestic and international flights</p>
            <img 
              src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
              alt="Flight booking"
              className="w-full h-32 object-cover rounded-lg"
            />
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <Hotel className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <h3 className="font-semibold text-gray-900 mb-2">Book Hotel</h3>
            <p className="text-sm text-gray-600 mb-4">Find and reserve accommodations worldwide</p>
            <img 
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
              alt="Hotel booking"
              className="w-full h-32 object-cover rounded-lg"
            />
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <MapPin className="h-12 w-12 text-purple-600 mx-auto mb-4" />
            <h3 className="font-semibold text-gray-900 mb-2">Tour Package</h3>
            <p className="text-sm text-gray-600 mb-4">Create custom travel experiences and tours</p>
            <img 
              src="https://images.unsplash.com/photo-1469041797191-50ace28483c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
              alt="Tour package"
              className="w-full h-32 object-cover rounded-lg"
            />
          </CardContent>
        </Card>
      </div>

      {/* Recent Bookings */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Bookings</CardTitle>
          <CardDescription>Latest reservations and confirmations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {bookings.map((booking) => (
              <div key={booking.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                      {booking.type === 'Flight' && <Plane className="h-6 w-6 text-blue-600" />}
                      {booking.type === 'Hotel' && <Hotel className="h-6 w-6 text-green-600" />}
                      {booking.type === 'Tour Package' && <MapPin className="h-6 w-6 text-purple-600" />}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{booking.id} - {booking.customer}</h3>
                      <p className="text-sm text-gray-600">{booking.service}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Badge variant={booking.status === 'Confirmed' ? 'default' : 'secondary'}>
                      {booking.status}
                    </Badge>
                    <span className="font-semibold text-primary">{booking.amount}</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-3 w-3" />
                    <span>Departure: {booking.date}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-3 w-3" />
                    <span>Return: {booking.returnDate}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-3 w-3" />
                    <span>Booked: {booking.bookingDate}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Plane className="h-3 w-3" />
                    <span>{booking.airline}</span>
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

export default BookingSystem;
