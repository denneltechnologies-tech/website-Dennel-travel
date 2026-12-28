
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Users, 
  Calendar, 
  MapPin, 
  CreditCard, 
  BarChart3, 
  LogOut,
  Bell,
  Search,
  Plus,
  TrendingUp,
  DollarSign,
  Plane,
  TrendingDown,
  PiggyBank,
  Receipt
} from 'lucide-react';
import CustomerManagement from './dashboard/CustomerManagement';
import BookingSystem from './dashboard/BookingSystem';
import TourManagement from './dashboard/TourManagement';
import PaymentModule from './dashboard/PaymentModule';
import FinancialReports from './dashboard/FinancialReports';
import IncomeTracking from './dashboard/IncomeTracking';
import ExpenseTracking from './dashboard/ExpenseTracking';

interface DashboardProps {
  user: { name: string; role: string };
  onLogout: () => void;
}

const Dashboard = ({ user, onLogout }: DashboardProps) => {
  const [activeModule, setActiveModule] = useState('overview');

  const modules = [
    { id: 'overview', name: 'Overview', icon: BarChart3 },
    { id: 'customers', name: 'Customers', icon: Users },
    { id: 'bookings', name: 'Bookings', icon: Calendar },
    { id: 'tours', name: 'Tours', icon: MapPin },
    { id: 'payments', name: 'Payments', icon: CreditCard },
    { id: 'income', name: 'Income', icon: TrendingUp },
    { id: 'expenses', name: 'Expenses', icon: TrendingDown },
    { id: 'reports', name: 'Reports', icon: BarChart3 }
  ];

  const renderActiveModule = () => {
    switch (activeModule) {
      case 'customers':
        return <CustomerManagement />;
      case 'bookings':
        return <BookingSystem />;
      case 'tours':
        return <TourManagement />;
      case 'payments':
        return <PaymentModule />;
      case 'income':
        return <IncomeTracking />;
      case 'expenses':
        return <ExpenseTracking />;
      case 'reports':
        return <FinancialReports />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <img 
                src="/lovable-uploads/b9fc0818-7c66-4bfb-8088-f0720bf04751.png" 
                alt="Denel Travel Logo" 
                className="h-10 w-auto"
              />
              <h1 className="text-xl font-semibold text-gray-900">Business Dashboard</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <Button variant="ghost" size="sm">
                <Bell className="h-4 w-4" />
              </Button>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-700">{user.name}</span>
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">{user.role}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={onLogout}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <div className="w-64 bg-white rounded-lg shadow-sm p-6">
            <nav className="space-y-2">
              {modules.map((module) => (
                <button
                  key={module.id}
                  onClick={() => setActiveModule(module.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-3 rounded-lg text-left transition-colors ${
                    activeModule === module.id
                      ? 'bg-primary text-white shadow-md'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <module.icon className="h-5 w-5" />
                  <span className="font-medium">{module.name}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {renderActiveModule()}
          </div>
        </div>
      </div>
    </div>
  );
};

const DashboardOverview = () => {
  const stats = [
    { name: 'Total Revenue', value: '$128,450', change: '+15%', icon: DollarSign, color: 'text-green-600', bg: 'bg-green-50' },
    { name: 'Total Expenses', value: '$45,230', change: '+8%', icon: TrendingDown, color: 'text-red-600', bg: 'bg-red-50' },
    { name: 'Net Profit', value: '$83,220', change: '+22%', icon: TrendingUp, color: 'text-primary', bg: 'bg-blue-50' },
    { name: 'Active Clients', value: '156', change: '+12%', icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' }
  ];

  const recentTransactions = [
    { type: 'income', description: 'Flight Booking - John Doe', amount: '+$1,250', date: '2 hours ago', status: 'completed' },
    { type: 'expense', description: 'Office Rent Payment', amount: '-$2,500', date: '1 day ago', status: 'completed' },
    { type: 'income', description: 'Visa Application Fee - Sarah Smith', amount: '+$500', date: '2 days ago', status: 'completed' },
    { type: 'expense', description: 'Marketing & Advertising', amount: '-$800', date: '3 days ago', status: 'completed' }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Business Overview</h2>
        <p className="text-gray-600">Welcome back! Here's your business performance at a glance.</p>
      </div>

      {/* Enhanced Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow border-l-4 border-l-primary">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-600 mb-1">{stat.name}</p>
                  <p className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</p>
                  <div className="flex items-center">
                    <span className="text-sm text-green-600 font-medium">{stat.change}</span>
                    <span className="text-sm text-gray-500 ml-1">from last month</span>
                  </div>
                </div>
                <div className={`p-3 rounded-full ${stat.bg}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Receipt className="h-5 w-5" />
              <span>Recent Transactions</span>
            </CardTitle>
            <CardDescription>Latest income and expense entries</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTransactions.map((transaction, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${transaction.type === 'income' ? 'bg-green-100' : 'bg-red-100'}`}>
                      {transaction.type === 'income' ? (
                        <TrendingUp className="h-4 w-4 text-green-600" />
                      ) : (
                        <TrendingDown className="h-4 w-4 text-red-600" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{transaction.description}</p>
                      <p className="text-sm text-gray-500">{transaction.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                      {transaction.amount}
                    </p>
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                      {transaction.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <Button className="h-20 flex flex-col items-center justify-center space-y-2 bg-green-600 hover:bg-green-700">
                <Plus className="h-6 w-6" />
                <span className="text-sm">Add Income</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2 border-red-200 hover:bg-red-50">
                <TrendingDown className="h-6 w-6 text-red-600" />
                <span className="text-sm text-red-600">Add Expense</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                <Calendar className="h-6 w-6" />
                <span className="text-sm">New Booking</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                <BarChart3 className="h-6 w-6" />
                <span className="text-sm">View Reports</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
