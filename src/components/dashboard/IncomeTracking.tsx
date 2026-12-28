
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Plus, 
  TrendingUp, 
  DollarSign, 
  Calendar,
  Filter,
  Download,
  Search,
  Edit,
  Trash2
} from 'lucide-react';

const IncomeTracking = () => {
  const [showAddForm, setShowAddForm] = useState(false);

  const incomeCategories = [
    { name: 'Flight Bookings', total: '$45,200', count: 89, color: 'bg-blue-500' },
    { name: 'Visa Applications', total: '$25,600', count: 128, color: 'bg-green-500' },
    { name: 'Tour Packages', total: '$38,900', count: 34, color: 'bg-purple-500' },
    { name: 'Hotel Bookings', total: '$19,300', count: 67, color: 'bg-orange-500' },
    { name: 'Consultation Fees', total: '$8,500', count: 45, color: 'bg-pink-500' }
  ];

  const recentIncome = [
    { id: 1, date: '2024-04-15', description: 'Flight Booking - John Doe (London)', category: 'Flight Bookings', amount: 1250, client: 'John Doe' },
    { id: 2, date: '2024-04-15', description: 'F1 Visa Application - Sarah Smith', category: 'Visa Applications', amount: 500, client: 'Sarah Smith' },
    { id: 3, date: '2024-04-14', description: 'Dubai Tour Package - Mike Johnson', category: 'Tour Packages', amount: 2890, client: 'Mike Johnson' },
    { id: 4, date: '2024-04-14', description: 'Hotel Booking - Emma Wilson (Paris)', category: 'Hotel Bookings', amount: 680, client: 'Emma Wilson' },
    { id: 5, date: '2024-04-13', description: 'B1/B2 Visa Consultation - David Brown', category: 'Consultation Fees', amount: 200, client: 'David Brown' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Income Tracking</h2>
          <p className="text-gray-600">Monitor and manage all revenue streams</p>
        </div>
        <Button 
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-green-600 hover:bg-green-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Income
        </Button>
      </div>

      {/* Income Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-2xl font-bold text-green-600">$137.5K</p>
                <p className="text-sm text-gray-600">Total Income</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-2xl font-bold text-blue-600">$11.5K</p>
                <p className="text-sm text-gray-600">This Month</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Calendar className="h-8 w-8 text-purple-600" />
              <div>
                <p className="text-2xl font-bold text-purple-600">$1,850</p>
                <p className="text-sm text-gray-600">Today</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-8 w-8 text-orange-600" />
              <div>
                <p className="text-2xl font-bold text-orange-600">+18%</p>
                <p className="text-sm text-gray-600">Growth Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Income Form */}
      {showAddForm && (
        <Card>
          <CardHeader>
            <CardTitle>Add New Income Entry</CardTitle>
            <CardDescription>Record a new income transaction</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <Label htmlFor="amount">Amount ($)</Label>
                <Input id="amount" type="number" placeholder="0.00" />
              </div>
              <div>
                <Label htmlFor="category">Category</Label>
                <select id="category" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary">
                  <option>Flight Bookings</option>
                  <option>Visa Applications</option>
                  <option>Tour Packages</option>
                  <option>Hotel Bookings</option>
                  <option>Consultation Fees</option>
                </select>
              </div>
              <div>
                <Label htmlFor="client">Client Name</Label>
                <Input id="client" placeholder="Enter client name" />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Input id="description" placeholder="Enter description" />
              </div>
              <div>
                <Label htmlFor="date">Date</Label>
                <Input id="date" type="date" />
              </div>
              <div className="flex items-end space-x-2">
                <Button className="bg-green-600 hover:bg-green-700">Save Income</Button>
                <Button variant="outline" onClick={() => setShowAddForm(false)}>Cancel</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Income Categories */}
      <Card>
        <CardHeader>
          <CardTitle>Income by Category</CardTitle>
          <CardDescription>Revenue breakdown by service type</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {incomeCategories.map((category, index) => (
              <div key={index} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-3 mb-3">
                  <div className={`w-4 h-4 rounded-full ${category.color}`}></div>
                  <h3 className="font-semibold text-gray-900">{category.name}</h3>
                </div>
                <div className="space-y-2">
                  <p className="text-2xl font-bold text-green-600">{category.total}</p>
                  <p className="text-sm text-gray-600">{category.count} transactions</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Income Entries */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Recent Income Entries</CardTitle>
              <CardDescription>Latest income transactions</CardDescription>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search income entries..."
                className="pl-10"
              />
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Description</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Client</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Category</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Amount</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentIncome.map((entry) => (
                  <tr key={entry.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">{entry.date}</td>
                    <td className="py-3 px-4">{entry.description}</td>
                    <td className="py-3 px-4">{entry.client}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                        {entry.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-semibold text-green-600">${entry.amount.toLocaleString()}</td>
                    <td className="py-3 px-4">
                      <div className="flex space-x-2">
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default IncomeTracking;
