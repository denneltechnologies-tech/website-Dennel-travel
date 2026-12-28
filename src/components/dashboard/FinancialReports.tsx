
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  Download,
  Calendar,
  FileText,
  PieChart,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

const FinancialReports = () => {
  const reportTypes = [
    {
      name: 'Profit & Loss Statement',
      description: 'Revenue, expenses, and net profit analysis',
      icon: TrendingUp,
      lastGenerated: '2024-04-15',
      status: 'Up to date'
    },
    {
      name: 'Cash Flow Report',
      description: 'Money in and out of your business',
      icon: DollarSign,
      lastGenerated: '2024-04-14',
      status: 'Needs update'
    },
    {
      name: 'Balance Sheet',
      description: 'Assets, liabilities, and equity overview',
      icon: BarChart3,
      lastGenerated: '2024-04-13',
      status: 'Up to date'
    },
    {
      name: 'Revenue by Service',
      description: 'Performance breakdown by service type',
      icon: PieChart,
      lastGenerated: '2024-04-15',
      status: 'Up to date'
    }
  ];

  const monthlyData = [
    { month: 'Jan', revenue: 25000, expenses: 18000, profit: 7000 },
    { month: 'Feb', revenue: 28000, expenses: 19500, profit: 8500 },
    { month: 'Mar', revenue: 32000, expenses: 21000, profit: 11000 },
    { month: 'Apr', revenue: 35000, expenses: 22500, profit: 12500 }
  ];

  const serviceRevenue = [
    { service: 'Flight Bookings', revenue: '$45,200', percentage: 35, trend: 'up' },
    { service: 'Tour Packages', revenue: '$38,900', percentage: 30, trend: 'up' },
    { service: 'Visa Applications', revenue: '$25,600', percentage: 20, trend: 'down' },
    { service: 'Hotel Bookings', revenue: '$19,300', percentage: 15, trend: 'up' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Financial Reports & Analytics</h2>
          <p className="text-gray-600">Track income, expenses, and business performance</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Download className="h-4 w-4 mr-2" />
          Export All Reports
        </Button>
      </div>

      {/* Financial Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-2xl font-bold text-green-600">$129K</p>
                <p className="text-sm text-gray-600">Total Revenue</p>
                <p className="text-xs text-green-600 flex items-center">
                  <ArrowUpRight className="h-3 w-3 mr-1" />
                  +12% vs last month
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-2xl font-bold text-blue-600">$81K</p>
                <p className="text-sm text-gray-600">Total Expenses</p>
                <p className="text-xs text-red-600 flex items-center">
                  <ArrowUpRight className="h-3 w-3 mr-1" />
                  +8% vs last month
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <BarChart3 className="h-8 w-8 text-purple-600" />
              <div>
                <p className="text-2xl font-bold text-purple-600">$48K</p>
                <p className="text-sm text-gray-600">Net Profit</p>
                <p className="text-xs text-green-600 flex items-center">
                  <ArrowUpRight className="h-3 w-3 mr-1" />
                  +18% vs last month
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <PieChart className="h-8 w-8 text-orange-600" />
              <div>
                <p className="text-2xl font-bold text-orange-600">37%</p>
                <p className="text-sm text-gray-600">Profit Margin</p>
                <p className="text-xs text-green-600 flex items-center">
                  <ArrowUpRight className="h-3 w-3 mr-1" />
                  +3% vs last month
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Report Generation */}
      <Card>
        <CardHeader>
          <CardTitle>Available Reports</CardTitle>
          <CardDescription>Generate and download financial reports</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reportTypes.map((report, index) => (
              <div key={index} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-blue-50 rounded-lg">
                      <report.icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{report.name}</h3>
                      <p className="text-sm text-gray-600">{report.description}</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">Last Generated:</span>
                    <span className="font-medium">{report.lastGenerated}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">Status:</span>
                    <span className={`font-medium ${report.status === 'Up to date' ? 'text-green-600' : 'text-orange-600'}`}>
                      {report.status}
                    </span>
                  </div>
                  <div className="flex space-x-2 pt-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <FileText className="h-4 w-4 mr-2" />
                      Generate
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Monthly Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Financial Performance</CardTitle>
            <CardDescription>Revenue, expenses, and profit trends</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {monthlyData.map((month, index) => (
                <div key={index} className="border-b pb-4 last:border-b-0">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-medium text-gray-900">{month.month} 2024</h4>
                    <span className="text-sm font-medium text-primary">${month.profit.toLocaleString()} profit</span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Revenue</p>
                      <p className="font-medium text-green-600">${month.revenue.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Expenses</p>
                      <p className="font-medium text-red-600">${month.expenses.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Margin</p>
                      <p className="font-medium">{Math.round((month.profit / month.revenue) * 100)}%</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Revenue by Service</CardTitle>
            <CardDescription>Performance breakdown by service category</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {serviceRevenue.map((service, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">{service.service}</h4>
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-primary">{service.revenue}</span>
                        {service.trend === 'up' ? (
                          <ArrowUpRight className="h-4 w-4 text-green-600" />
                        ) : (
                          <ArrowDownRight className="h-4 w-4 text-red-600" />
                        )}
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full" 
                        style={{width: `${service.percentage}%`}}
                      ></div>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{service.percentage}% of total revenue</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Export Options */}
      <Card>
        <CardHeader>
          <CardTitle>Export & Accounting Integration</CardTitle>
          <CardDescription>Export data for external accounting software</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="h-16 flex flex-col items-center justify-center space-y-2">
              <Download className="h-6 w-6" />
              <span className="text-sm">Excel Export</span>
            </Button>
            <Button variant="outline" className="h-16 flex flex-col items-center justify-center space-y-2">
              <FileText className="h-6 w-6" />
              <span className="text-sm">PDF Reports</span>
            </Button>
            <Button variant="outline" className="h-16 flex flex-col items-center justify-center space-y-2">
              <Calendar className="h-6 w-6" />
              <span className="text-sm">QuickBooks Sync</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FinancialReports;
