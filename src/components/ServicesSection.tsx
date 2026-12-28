
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Plane, FileText, MapPin } from 'lucide-react';
import { useSiteSettings } from '@/hooks/useSiteSettings';

const SERVICE_ICONS = [
  <GraduationCap key="grad" className="h-8 w-8" />,
  <FileText key="file" className="h-8 w-8" />,
  <Plane key="plane" className="h-8 w-8" />,
  <MapPin key="map" className="h-8 w-8" />,
];

const ServicesSection = () => {
  const { settings } = useSiteSettings();
  const services = settings.services.map((s, idx) => ({
    ...s,
    icon: SERVICE_ICONS[idx % SERVICE_ICONS.length],
  }));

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
