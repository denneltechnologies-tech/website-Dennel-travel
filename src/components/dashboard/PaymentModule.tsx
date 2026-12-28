
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  CreditCard, 
  Smartphone, 
  Building, 
  Receipt,
  DollarSign,
  RefreshCw,
  Download,
  Search,
  TrendingUp
} from 'lucide-react';

const PaymentModule = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const payments = [
    {
      id: 'PAY001',
      customer: 'John Doe',
      service: 'Flight Booking - London',
      amount: '$1,250.00',
      method: 'Credit Card',
      status: 'Completed',
      date: '2024-04-15',
      invoiceId: 'INV001',
      reference: 'CC123456789'
    },
    {
      id: 'PAY002',
      customer: 'Sarah Smith',
      service: 'Dubai Tour Package',
      amount: '$2,890.00',
      method: 'Mobile Money',
      status: 'Pending',
      date: '2024-04-16',
      invoiceId: 'INV002',
      reference: 'MM987654321'
    },
    {
      id: 'PAY003',
      customer: 'Mike Johnson',
      service: 'Visa Application Fee',
      amount: '$500.00',
      method: 'Bank Transfer',
      status: 'Completed',
      date: '2024-04-14',
      invoiceId: 'INV003',
      reference: 'BT456789123'
    }
  ];

  const paymentMethods = [
    { name: 'Credit Card', icon: CreditCard, count: 156, revenue: '$45,200' },
    { name: 'Mobile Money', icon: Smartphone, count: 89, revenue: '$28,500' },
    { name: 'Bank Transfer', icon: Building, count: 34, revenue: '$18,900' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Payment & Invoicing</h2>
          <p className="text-gray-600">Manage payments, invoices, and financial transactions</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Receipt className="h-4 w-4 mr-2" />
          Create Invoice
        </Button>
      </div>

      {/* Payment Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-2xl font-bold">$92,600</p>
                <p className="text-sm text-gray-600">Total Revenue</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Receipt className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">279</p>
                <p className="text-sm text-gray-600">Total Invoices</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-8 w-8 text-purple-600" />
              <div>
                <p className="text-2xl font-bold">94%</p>
                <p className="text-sm text-gray-600">Success Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <RefreshCw className="h-8 w-8 text-orange-600" />
              <div>
                <p className="text-2xl font-bold">$2,400</p>
                <p className="text-sm text-gray-600">Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payment Methods */}
      <Card>
        <CardHeader>
          <CardTitle>Payment Methods</CardTitle>
          <CardDescription>Accepted payment options and performance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {paymentMethods.map((method, index) => (
              <div key={index} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 bg-blue-50 rounded-full">
                    <method.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{method.name}</h3>
                    <p className="text-sm text-gray-600">{method.count} transactions</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Revenue:</span>
                    <span className="font-semibold text-primary">{method.revenue}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{width: `${(index + 1) * 30}%`}}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Payment Processing Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common payment and invoice operations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <Button className="h-20 flex flex-col items-center justify-center space-y-2">
                <Receipt className="h-6 w-6" />
                <span className="text-sm">Generate Invoice</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                <CreditCard className="h-6 w-6" />
                <span className="text-sm">Process Payment</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                <RefreshCw className="h-6 w-6" />
                <span className="text-sm">Issue Refund</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2">
                <Download className="h-6 w-6" />
                <span className="text-sm">Export Reports</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Payment Security</CardTitle>
            <CardDescription>Secure payment processing features</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <span className="text-sm font-medium text-green-800">SSL Encryption</span>
                <Badge variant="default" className="bg-green-600">Active</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <span className="text-sm font-medium text-green-800">PCI Compliance</span>
                <Badge variant="default" className="bg-green-600">Certified</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <span className="text-sm font-medium text-green-800">Fraud Detection</span>
                <Badge variant="default" className="bg-green-600">Enabled</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="text-sm font-medium text-blue-800">Mobile Money API</span>
                <Badge variant="default" className="bg-blue-600">Connected</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Payments */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Payments</CardTitle>
          <CardDescription>Latest payment transactions and invoices</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {payments.map((payment) => (
              <div key={payment.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center">
                      {payment.method === 'Credit Card' && <CreditCard className="h-6 w-6 text-green-600" />}
                      {payment.method === 'Mobile Money' && <Smartphone className="h-6 w-6 text-blue-600" />}
                      {payment.method === 'Bank Transfer' && <Building className="h-6 w-6 text-purple-600" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-semibold text-gray-900">{payment.id}</h3>
                        <Badge variant={payment.status === 'Completed' ? 'default' : 'secondary'}>
                          {payment.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">{payment.customer} - {payment.service}</p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2 text-sm text-gray-600">
                        <span>Method: {payment.method}</span>
                        <span>Date: {payment.date}</span>
                        <span>Invoice: {payment.invoiceId}</span>
                        <span>Ref: {payment.reference}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-primary">{payment.amount}</p>
                    <div className="flex space-x-2 mt-2">
                      <Button variant="ghost" size="sm">
                        <Receipt className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4" />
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

export default PaymentModule;
