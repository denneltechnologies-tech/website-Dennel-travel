
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, Globe, Users, Award } from 'lucide-react';
import { useSiteSettings } from '@/hooks/useSiteSettings';

const AboutSection = () => {
  const { settings } = useSiteSettings();
  const { about } = settings;

  const features = [
    {
      icon: <CheckCircle className="h-6 w-6" />,
      title: "Expert Guidance",
      description: "Professional consultants with years of experience"
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Global Network",
      description: "Partnerships worldwide for seamless service"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Personalized Service",
      description: "Tailored solutions for every client's needs"
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "Success Guarantee",
      description: "98% success rate in visa applications"
    }
  ];

  return (
    <section id="about" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              {about.title}
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              {about.paragraph1}
            </p>
            <p className="text-lg text-gray-600 mb-8">
              {about.paragraph2}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="text-primary mt-1">{feature.icon}</div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <img 
                  src={about.image}
                  alt="About Denel Travel"
                  className="w-full h-96 object-cover"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
