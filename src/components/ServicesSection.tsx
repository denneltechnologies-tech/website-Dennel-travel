
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Plane, FileText, MapPin } from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      icon: <GraduationCap className="h-8 w-8" />,
      title: "Student Visa Processing",
      description: "Complete guidance for international student applications",
      features: ["Document preparation", "Application submission", "Interview coaching"]
    },
    {
      icon: <FileText className="h-8 w-8" />,
      title: "Visa Consultancy",
      description: "Expert visa processing for all purposes",
      features: ["Tourist visas", "Business visas", "Work permits"]
    },
    {
      icon: <Plane className="h-8 w-8" />,
      title: "Flight Booking",
      description: "Competitive flight booking services",
      features: ["Best prices", "Flexible dates", "Group bookings"]
    },
    {
      icon: <MapPin className="h-8 w-8" />,
      title: "Tour Packages",
      description: "Memorable travel experiences worldwide",
      features: ["Custom itineraries", "Group tours", "Solo adventures"]
    }
  ];

  return (
    <section id="services" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive travel and education services to help you achieve your global dreams
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit text-primary">
                  {service.icon}
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <Badge key={featureIndex} variant="secondary" className="mr-2">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
