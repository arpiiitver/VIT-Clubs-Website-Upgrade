import { useState, useMemo } from 'react';
import { Search, Sparkles, Code, Star, Trophy, Music, Cpu, Zap, Users, ArrowRight } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { categories } from '../data/clubs';

const iconMap = {
  Sparkles,
  Code,
  Star,
  Trophy,
  Music,
  Cpu,
  Zap,
  Users,
};

const categoryColors = {
  'All': 'bg-slate-700',
  'Technical': 'bg-blue-600',
  'Cultural': 'bg-pink-600',
  'Sports': 'bg-green-600',
  'Automotive': 'bg-orange-600',
  'Astronomy': 'bg-indigo-600',
};

export default function ClubsGrid({ clubs, onClubClick, onRegister }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredClubs = useMemo(() => {
    return clubs.filter((club) => {
      const matchesSearch = 
        club.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        club.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        club.tagline.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory === 'All' || club.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [clubs, searchQuery, selectedCategory]);

  return (
    <section id="clubs-section" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/3 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4 tracking-tight">
            OUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">CLUBS</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">
            From technical innovation to cultural expression, find the perfect club 
            that matches your passion.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-12 max-w-4xl mx-auto">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <Input
              type="text"
              placeholder="Search clubs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 py-4 text-base"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? `${categoryColors[category]} text-white`
                    : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Clubs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {filteredClubs.map((club, index) => {
            const IconComponent = iconMap[club.icon] || Sparkles;
            return (
              <div
                key={club.id}
                onClick={() => onClubClick(club)}
                className="group relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 cursor-pointer hover:border-white/30 transition-all duration-500 card-hover overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Hover Gradient */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${club.color}30, transparent 70%)`,
                  }}
                />

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div 
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300"
                    style={{ background: `linear-gradient(135deg, ${club.color}, ${club.color}80)` }}
                  >
                    <IconComponent className="w-7 h-7 text-white" />
                  </div>

                  {/* Category */}
                  <span 
                    className="text-xs font-medium uppercase tracking-wider mb-3 block"
                    style={{ color: club.color }}
                  >
                    {club.category}
                  </span>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                    {club.name}
                  </h3>

                  {/* Tagline */}
                  <p className="text-sm text-slate-400 mb-5 line-clamp-2">
                    {club.tagline}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {club.features.slice(0, 3).map((feature, i) => (
                      <span 
                        key={i}
                        className="text-xs px-2 py-1 rounded-md bg-white/5 text-slate-400"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <span className="text-sm text-indigo-400 flex items-center gap-1 group-hover:gap-2 transition-all">
                      Details
                      <ArrowRight className="w-4 h-4" />
                    </span>
                    <Button
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        onRegister(club);
                      }}
                      className="rounded-full text-xs"
                      style={{ 
                        background: `linear-gradient(135deg, ${club.color}, ${club.color}80)`,
                      }}
                    >
                      Join
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredClubs.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-white/5 flex items-center justify-center">
              <Search className="w-10 h-10 text-slate-500" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">
              No clubs found
            </h3>
            <p className="text-slate-400">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
