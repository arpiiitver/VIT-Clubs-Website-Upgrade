import { Rocket, Star, Users, Calendar, Heart, Zap } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';

const highlights = [
  {
    icon: Rocket,
    title: 'Technical Excellence',
    description: 'From GDSC to TRF, explore cutting-edge technology and innovation.',
    color: '#3B82F6',
  },
  {
    icon: Star,
    title: 'Cultural Expression',
    description: 'Express yourself through dance, events, and creative arts.',
    color: '#EC4899',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'Join a vibrant community of 1000+ students sharing similar passions.',
    color: '#8B5CF6',
  },
  {
    icon: Calendar,
    title: '50+ Events Yearly',
    description: 'From Vishwakarandak to tech fests, there\'s always something happening.',
    color: '#F59E0B',
  },
  {
    icon: Heart,
    title: 'Lifelong Friendships',
    description: 'Build connections and memories that last beyond college.',
    color: '#EF4444',
  },
  {
    icon: Zap,
    title: 'Skill Development',
    description: 'Learn new skills, lead teams, and grow personally and professionally.',
    color: '#10B981',
  },
];

export default function About() {
  return (
    <section id="about-section" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4 tracking-tight">
            WHY <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">JOIN?</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            College isn't just about academics. It's about discovering who you are, 
            what you love, and who you want to become.
          </p>
        </div>

        {/* Welcome Message */}
        <Card className="border-white/10 mb-16 max-w-4xl mx-auto">
          <CardContent className="p-8">
            <p className="text-slate-300 leading-relaxed text-lg">
              Welcome to the vibrant world of Vishwakarma Institute of Technology, 
              where education meets exhilaration and innovation knows no bounds! 
              As you embark on your engineering journey with us, gear up to be a part 
              of an electrifying tapestry of extracurricular experiences that go beyond 
              textbooks and classrooms.
            </p>
            <p className="text-slate-300 leading-relaxed text-lg mt-4">
              At VIT, these clubs aren't just organizations; they're gateways to a dynamic, 
              enriching, and unforgettable college life. So, what are you waiting for? 
              Dive into the excitement, register for the clubs that resonate with your 
              passion, and let the adventure begin!
            </p>
          </CardContent>
        </Card>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <Card 
                key={index}
                className="border-white/10 hover:border-white/20 transition-all duration-300 group card-hover"
              >
                <CardContent className="p-6">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transform group-hover:scale-110 transition-transform"
                    style={{ backgroundColor: `${item.color}20` }}
                  >
                    <IconComponent 
                      className="w-6 h-6" 
                      style={{ color: item.color }}
                    />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-400">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quote */}
        <div className="mt-20 text-center">
          <blockquote className="text-2xl sm:text-3xl font-light text-white/90 italic max-w-3xl mx-auto">
            "The clubs at VIT aren't just about activities; they're about 
            <span className="text-indigo-400"> creating memories</span>, 
            <span className="text-purple-400"> building friendships</span>, and 
            <span className="text-pink-400"> discovering yourself</span>."
          </blockquote>
        </div>
      </div>
    </section>
  );
}
