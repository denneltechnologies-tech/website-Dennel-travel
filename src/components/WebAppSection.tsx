
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Users, 
  Calendar, 
  MapPin, 
  CreditCard, 
  BarChart3,
  ArrowRight,
  Monitor,
  Smartphone
} from 'lucide-react';

interface WebAppSectionProps {
  onAccessApp: () => void;
}

const WebAppSection = ({ onAccessApp }: WebAppSectionProps) => {
  const features = [
    {
      icon: Users,
      title: "Customer Management Module",
      description: "Create & manage customer profiles, track service history, and enable in-app communication (CRM)",
      features: ["Customer Profiles", "Service History", "CRM Integration", "Communication Tools"],
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      icon: Calendar,
      title: "Booking & Reservation System",
      description: "Book flights, hotels, and tours in real-time with instant confirmations",
      features: ["Real-time Booking", "Availability Check", "Instant Confirmations", "Travel Reminders"],
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      icon: MapPin,
      title: "Tour & Package Management",
      description: "Custom travel experiences with seasonal packages, group tours, and vendor management",
      features: ["Custom Packages", "Group Tours", "Vendor Management", "Promotions & Discounts"],
      image: "https://images.unsplash.com/photo-1469041797191-50ace28483c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      icon: CreditCard,
      title: "Payment & Invoicing Module",
      description: "Accept payments via multiple methods with automatic invoicing and refund workflows",
      features: ["Multi-payment Options", "Auto Invoicing", "Digital Receipts", "Refund Processing"],
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      icon: BarChart3,
      title: "Financial Tracking & Reports",
      description: "Comprehensive financial analytics with profit & loss, cash flow, and balance sheet reports",
      features: ["P&L Reports", "Cash Flow Analysis", "Balance Sheets", "Export Options"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    }
  ];

  return (
    <section id="webapp" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Denel Travel Web App
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Comprehensive travel management platform with advanced features for booking, customer management, and financial tracking
          </p>
          <Button 
            onClick={onAccessApp}
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-white"
          >
            <Monitor className="mr-2 h-5 w-5" />
            Access Demo Dashboard
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>

        {/* App Preview */}
        <div className="mb-16">
          <Card className="overflow-hidden shadow-2xl">
            <div className="bg-gradient-to-r from-primary to-primary/80 p-6">
              <div className="flex items-center space-x-4 text-white">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-white/30 rounded-full"></div>
                  <div className="w-3 h-3 bg-white/30 rounded-full"></div>
                  <div className="w-3 h-3 bg-white/30 rounded-full"></div>
                </div>
                <div className="text-sm">Denel Travel Dashboard</div>
              </div>
            </div>
            <div className="p-8 bg-gray-50">
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                alt="Dashboard Preview"
                className="w-full h-64 object-cover rounded-lg shadow-lg"
              />
            </div>
          </Card>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <Card key={index} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className={`grid lg:grid-cols-2 gap-8 ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                {/* Content */}
                <div className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="p-3 bg-primary/10 rounded-xl">
                      <feature.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{feature.title}</h3>
                  </div>
                  
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    {feature.description}
                  </p>
                  
                  <div className="space-y-3">
                    {feature.features.map((item, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-accent rounded-full"></div>
                        <span className="text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Image */}
                <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                  <img 
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Platform Benefits */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Our Platform?</h3>
            <p className="text-xl text-gray-600">Built for modern travel businesses with scalability in mind</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center p-8">
              <Monitor className="h-12 w-12 text-primary mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Web-Based Platform</h4>
              <p className="text-gray-600">Access from anywhere with internet connection. No downloads required.</p>
            </Card>
            
            <Card className="text-center p-8">
              <Smartphone className="h-12 w-12 text-primary mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Mobile Responsive</h4>
              <p className="text-gray-600">Fully optimized for mobile devices and tablets for on-the-go management.</p>
            </Card>
            
            <Card className="text-center p-8">
              <BarChart3 className="h-12 w-12 text-primary mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Real-Time Analytics</h4>
              <p className="text-gray-600">Get instant insights into your business performance and customer behavior.</p>
            </Card>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <Card className="bg-gradient-to-r from-primary to-primary/80 text-white p-12">
            <h3 className="text-3xl font-bold mb-4">Ready to Transform Your Travel Business?</h3>
            <p className="text-xl mb-8 text-white/90">
              Experience the power of our comprehensive travel management platform
            </p>
            <Button 
              onClick={onAccessApp}
              size="lg" 
              className="bg-accent hover:bg-accent/90 text-primary font-semibold"
            >
              Try Demo Account
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default WebAppSection;
