
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const TeamSection = () => {
  const team = [
    {
      name: "Nelson Adbodjah",
      role: "Founder & Lead Consultant",
      specialties: ["Visa Advisor", "Flight & Logistics Coordinator"],
      description: "Years of experience in international travel consultancy and visa processing, ensuring every client's journey starts right.",
      image: "/lovable-uploads/8705df66-2479-4ad4-bdba-be773fa534f2.png"
    },
    {
      name: "Dennis Aggrey Otoo", 
      role: "Operations Manager",
      specialties: ["Tech & Support Officer", "Student Application Specialist"],
      description: "Drives backend operations, from tech support to ensuring every student's application is thoroughly and professionally handled.",
      image: "/lovable-uploads/babf70f3-2d38-4a3e-b4d1-45b81f1b1aa7.png"
    },
    {
      name: "Oswald Mensah",
      role: "Marketing & Social Media Manager", 
      specialties: ["Digital Marketing", "Public Engagement"],
      description: "Manages public engagement, promotions, and outreach across digital platforms—ensuring Denel stays connected and visible.",
      image: "/lovable-uploads/e67c3271-ea48-42e8-bddc-114278c9283f.png"
    }
  ];

  return (
    <section id="team" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Meet the Team
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            Experienced professionals dedicated to making your global journey successful
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {team.map((member, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg overflow-hidden bg-white">
              <div className="relative p-6 pt-8">
                <div className="flex justify-center mb-6">
                  <div className="relative w-32 h-32 sm:w-36 sm:h-36 lg:w-40 lg:h-40">
                    <img 
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top rounded-full border-4 border-primary/20 group-hover:border-primary/40 transition-all duration-300 shadow-lg"
                    />
                  </div>
                </div>
              </div>
              
              <CardContent className="p-4 sm:p-6 pt-0 space-y-3 sm:space-y-4 text-center">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 group-hover:text-primary transition-colors mb-2">
                    {member.name}
                  </h3>
                  <p className="text-orange-600 font-bold text-base sm:text-lg mb-3">{member.role}</p>
                </div>

                <div className="flex flex-wrap justify-center gap-2 mb-4">
                  {member.specialties.map((specialty, specialtyIndex) => (
                    <Badge key={specialtyIndex} variant="secondary" className="bg-orange-50 text-orange-700 font-semibold text-xs sm:text-sm border border-orange-200">
                      {specialty}
                    </Badge>
                  ))}
                </div>

                <p className="text-gray-700 leading-relaxed text-sm sm:text-base font-medium">
                  {member.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
