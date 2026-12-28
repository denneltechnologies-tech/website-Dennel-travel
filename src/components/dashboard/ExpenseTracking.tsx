
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Plus, 
  TrendingDown, 
  DollarSign, 
  Calendar,
  Filter,
  Download,
  Search,
  Edit,
  Trash2,
  AlertTriangle
} from 'lucide-react';

const ExpenseTracking = () => {
  const [showAddForm, setShowAddForm] = useState(false);

  const expenseCategories = [
    { name: 'Office Rent', total: '$12,000', count: 4, color: 'bg-red-500', budget: '$15,000' },
    { name: 'Marketing & Advertising', total: '$8,500', count: 23, color: 'bg-orange-500', budget: '$10,000' },
    { name: 'Staff Salaries', total: '$18,600', count: 12, color: 'bg-purple-500', budget: '$20,000' },
    { name: 'Office Supplies', total: '$2,300', count: 45, color: 'bg-blue-500', budget: '$3,000' },
    { name: 'Travel & Transportation', total: '$4,200', count: 18, color: 'bg-green-500', budget: '$5,000' },
    { name: 'Software & Subscriptions', total: '$1,890', count: 8, color: 'bg-indigo-500', budget: '$2,500' }
  ];

  const recentExpenses = [
    { id: 1, date: '2024-04-15', description: 'Office Rent - April 2024', category: 'Office Rent', amount: 3000, vendor: 'Property Management Co.', receipt: true },
    { id: 2, date: '2024-04-14', description: 'Google Ads Campaign', category: 'Marketing & Advertising', amount: 850, vendor: 'Google Inc.', receipt: true },
    { id: 3, date: '2024-04-14', description: 'Staff Salary - John Doe', category: 'Staff Salaries', amount: 1550, vendor: 'Employee', receipt: false },
    { id: 4, date: '2024-04-13', description: 'Office Supplies Purchase', category: 'Office Supplies', amount: 245, vendor: 'Staples', receipt: true },
    { id: 5, date: '2024-04-13', description: 'Taxi Fare - Client Meeting', category: 'Travel & Transportation', amount: 45, vendor: 'Uber', receipt: true }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Expense Tracking</h2>
          <p className="text-gray-600">Monitor and control business expenses</p>
        </div>
        <Button 
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-red-600 hover:bg-red-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Expense
        </Button>
      </div>

      {/* Expense Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-8 w-8 text-red-600" />
              <div>
                <p className="text-2xl font-bold text-red-600">$47.5K</p>
                <p className="text-sm text-gray-600">Total Expenses</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <TrendingDown className="h-8 w-8 text-orange-600" />
              <div>
                <p className="text-2xl font-bold text-orange-600">$4.2K</p>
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
                <p className="text-2xl font-bold text-purple-600">$295</p>
                <p className="text-sm text-gray-600">Today</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-8 w-8 text-yellow-600" />
              <div>
                <p className="text-2xl font-bold text-yellow-600">85%</p>
                <p className="text-sm text-gray-600">Budget Used</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Expense Form */}
      {showAddForm && (
        <Card>
          <CardHeader>
            <CardTitle>Add New Expense Entry</CardTitle>
            <CardDescription>Record a new business expense</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <Label htmlFor="expense-amount">Amount ($)</Label>
                <Input id="expense-amount" type="number" placeholder="0.00" />
              </div>
              <div>
                <Label htmlFor="expense-category">Category</Label>
                <select id="expense-category" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary">
                  <option>Office Rent</option>
                  <option>Marketing & Advertising</option>
                  <option>Staff Salaries</option>
                  <option>Office Supplies</option>
                  <option>Travel & Transportation</option>
                  <option>Software & Subscriptions</option>
                </select>
              </div>
              <div>
                <Label htmlFor="vendor">Vendor/Supplier</Label>
                <Input id="vendor" placeholder="Enter vendor name" />
              </div>
              <div>
                <Label htmlFor="expense-description">Description</Label>
                <Input id="expense-description" placeholder="Enter description" />
              </div>
              <div>
                <Label htmlFor="expense-date">Date</Label>
                <Input id="expense-date" type="date" />
              </div>
              <div className="flex items-end space-x-2">
                <Button className="bg-red-600 hover:bg-red-700">Save Expense</Button>
                <Button variant="outline" onClick={() => setShowAddForm(false)}>Cancel</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Expense Categories with Budget Tracking */}
      <Card>
        <CardHeader>
          <CardTitle>Expense Categories & Budget</CardTitle>
          <CardDescription>Track spending against allocated budgets</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {expenseCategories.map((category, index) => {
              const spent = parseInt(category.total.replace('$', '').replace(',', ''));
              const budget = parseInt(category.budget.replace('$', '').replace(',', ''));
              const percentage = Math.round((spent / budget) * 100);
              
              return (
                <div key={index} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className={`w-4 h-4 rounded-full ${category.color}`}></div>
                      <h3 className="font-semibold text-gray-900">{category.name}</h3>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      percentage > 90 ? 'bg-red-100 text-red-800' : 
                      percentage > 75 ? 'bg-yellow-100 text-yellow-800' : 
                      'bg-green-100 text-green-800'
                    }`}>
                      {percentage}%
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Spent:</span>
                      <span className="font-semibold text-red-600">{category.total}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Budget:</span>
                      <span className="font-medium text-gray-900">{category.budget}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          percentage > 90 ? 'bg-red-500' : 
                          percentage > 75 ? 'bg-yellow-500' : 
                          'bg-green-500'
                        }`}
                        style={{width: `${Math.min(percentage, 100)}%`}}
                      ></div>
                    </div>
                    <p className="text-sm text-gray-600">{category.count} transactions</p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Recent Expense Entries */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Recent Expense Entries</CardTitle>
              <CardDescription>Latest business expenses</CardDescription>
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
                placeholder="Search expense entries..."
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
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Vendor</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Category</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Amount</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Receipt</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentExpenses.map((entry) => (
                  <tr key={entry.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">{entry.date}</td>
                    <td className="py-3 px-4">{entry.description}</td>
                    <td className="py-3 px-4">{entry.vendor}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                        {entry.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-semibold text-red-600">${entry.amount.toLocaleString()}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        entry.receipt ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {entry.receipt ? 'Yes' : 'Missing'}
                      </span>
                    </td>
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

export default ExpenseTracking;
