
import { ArrowRight, Globe, Users, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  const handleStartJourney = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLearnMore = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen relative overflow-hidden pt-14 sm:pt-16">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="/lovable-uploads/c22ee329-c37a-4295-944e-b52a4981ee44.png"
          alt="Book online travel"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/70 to-primary/50"></div>
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-16 sm:w-24 lg:w-32 h-16 sm:h-24 lg:h-32 border border-white/20 rounded-full animate-float"></div>
        <div className="absolute top-40 right-20 w-12 sm:w-16 lg:w-24 h-12 sm:h-16 lg:h-24 border border-white/20 rounded-full animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-32 left-1/4 w-8 sm:w-12 lg:w-16 h-8 sm:h-12 lg:h-16 border border-white/20 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[80vh]">
          {/* Hero Content */}
          <div className="space-y-6 sm:space-y-8 animate-fadeInUp text-gray-800">
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
                Your Gateway to 
                <span className="text-accent block">Global Opportunities</span>
              </h1>
              <p className="text-lg sm:text-xl lg:text-2xl text-gray-700 leading-relaxed">
                Expert guidance for international students, visa processing, flight booking, and memorable travel experiences.
              </p>
              <p className="text-base sm:text-lg text-accent font-medium">
                "Connecting you to the world"
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-accent hover:bg-accent/90 text-white font-semibold text-sm sm:text-base"
                onClick={handleStartJourney}
              >
                Start Your Journey
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-gray-600 text-gray-800 hover:bg-gray-100 text-sm sm:text-base"
                onClick={handleLearnMore}
              >
                Learn More
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-6 sm:pt-8 border-t border-gray-400/30">
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <Users className="h-6 w-6 sm:h-8 sm:w-8 text-accent" />
                </div>
                <div className="text-xl sm:text-2xl font-bold">500+</div>
                <div className="text-xs sm:text-sm text-gray-600">Students Guided</div>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <Globe className="h-6 w-6 sm:h-8 sm:w-8 text-accent" />
                </div>
                <div className="text-xl sm:text-2xl font-bold">25+</div>
                <div className="text-xs sm:text-sm text-gray-600">Countries Served</div>
              </div>
              <div className="text-center">
                <div className="flex justify-center mb-2">
                  <Award className="h-6 w-6 sm:h-8 sm:w-8 text-accent" />
                </div>
                <div className="text-xl sm:text-2xl font-bold">98%</div>
                <div className="text-xs sm:text-sm text-gray-600">Success Rate</div>
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-gray-300/30">
              <img 
                src="/lovable-uploads/c7c7b47b-a1b2-4126-8b11-328710edb068.png"
                alt="Travel consultation"
                className="rounded-xl w-full h-60 sm:h-80 object-cover"
              />
              <div className="mt-4 sm:mt-6 space-y-3 sm:space-y-4 text-gray-800">
                <h3 className="text-lg sm:text-xl font-semibold">Ready to Explore?</h3>
                <p className="text-sm sm:text-base text-gray-700">From student visas to dream destinations, we make your global journey seamless.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
