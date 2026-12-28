
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Users, 
  Calendar, 
  MapPin, 
  CreditCard, 
  ArrowRight,
  Monitor,
  Smartphone,
  Shield,
  Lock,
  Plane,
  Globe
} from 'lucide-react';

interface LoginSectionProps {
  onAccessApp: () => void;
}

const LoginSection = ({ onAccessApp }: LoginSectionProps) => {
  const services = [
    {
      icon: Users,
      title: "Student Application Support",
      description: "Complete guidance for international student applications and university admissions",
      image: "/lovable-uploads/2e2d52bb-cf6d-4b95-a47b-6374c4b34cfa.png"
    },
    {
      icon: Calendar,
      title: "Visa Processing Services",
      description: "Expert visa consultation and application processing for all destinations",
      image: "/lovable-uploads/3d9e8741-4e14-4b6d-9024-42bc5e3b0ad9.png"
    },
    {
      icon: Plane,
      title: "Flight Booking & Travel",
      description: "Competitive flight prices and comprehensive travel planning services",
      image: "/lovable-uploads/96e7ff4e-c5fb-47d4-96b3-bb8c4b06d87c.png"
    },
    {
      icon: Globe,
      title: "Tour Packages",
      description: "Customized tour packages for memorable travel experiences worldwide",
      image: "/lovable-uploads/44b4c4e7-b2ee-4b95-ad97-8c72a19dd96a.png"
    }
  ];

  return (
    <section id="login" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Discover our comprehensive travel and education services designed to make your global journey seamless and successful
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-8 lg:gap-12 mb-16">
          {services.map((service, index) => (
            <Card key={index} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className={`grid lg:grid-cols-2 gap-8 ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                {/* Content */}
                <div className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="p-3 bg-primary/10 rounded-xl">
                      <service.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
                  </div>
                  
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    {service.description}
                  </p>
                  
                  <Button className="bg-primary hover:bg-primary/90 text-white">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>

                {/* Image */}
                <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                  <img 
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Why Choose Us */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Denel Travel?</h3>
            <p className="text-xl text-gray-600">Your trusted partner for global opportunities</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center p-8">
              <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Trusted & Reliable</h4>
              <p className="text-gray-600">Years of experience helping students and travelers achieve their dreams.</p>
            </Card>
            
            <Card className="text-center p-8">
              <Users className="h-12 w-12 text-primary mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Expert Guidance</h4>
              <p className="text-gray-600">Professional consultants with in-depth knowledge of global requirements.</p>
            </Card>
            
            <Card className="text-center p-8">
              <Globe className="h-12 w-12 text-primary mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Global Network</h4>
              <p className="text-gray-600">Established partnerships worldwide for seamless service delivery.</p>
            </Card>
          </div>
        </div>

        {/* Staff Login Section */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-primary/80 to-primary/60 text-white p-12 max-w-2xl mx-auto">
            <div className="flex justify-center mb-6">
              <img 
                src="/lovable-uploads/b9fc0818-7c66-4bfb-8088-f0720bf04751.png" 
                alt="Denel Travel Logo" 
                className="h-16 w-auto"
              />
            </div>
            <h3 className="text-2xl font-bold mb-4">Staff Access Portal</h3>
            <p className="text-lg mb-6 text-white/90">
              Internal management system for Denel Travel staff operations
            </p>
            <Button 
              onClick={onAccessApp}
              size="lg" 
              className="bg-accent hover:bg-accent/90 text-primary font-semibold"
            >
              <Lock className="mr-2 h-5 w-5" />
              Staff Login
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default LoginSection;
