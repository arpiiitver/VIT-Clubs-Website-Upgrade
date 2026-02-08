import { ArrowLeft, Instagram, Mail, Phone, Users, Award, CheckCircle, Sparkles, Code, Star, Trophy, Music, Cpu, Zap } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';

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

export default function ClubDetail({ club, onBack, onRegister }) {
  const IconComponent = iconMap[club.icon] || Sparkles;

  return (
    <section className="py-8 relative min-h-screen">
      {/* Background */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(circle at 30% 20%, ${club.color}20 0%, transparent 50%),
                       radial-gradient(circle at 70% 80%, ${club.color}10 0%, transparent 50%)`,
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-6 text-slate-400 hover:text-white hover:bg-white/10"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Clubs
        </Button>

        {/* Hero Card */}
        <Card className="mb-8 overflow-hidden border-0">
          <div 
            className="h-56 sm:h-72 relative"
            style={{
              background: `linear-gradient(135deg, ${club.color}90, ${club.color}50)`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
            
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 sm:gap-6">
                {/* Icon */}
                <div 
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl flex items-center justify-center shadow-2xl"
                  style={{ background: `linear-gradient(135deg, ${club.color}, ${club.color}80)` }}
                >
                  <IconComponent className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
                </div>

                {/* Title Section */}
                <div className="flex-1">
                  <Badge 
                    className="mb-2"
                    style={{ 
                      backgroundColor: `${club.color}40`,
                      color: 'white',
                    }}
                  >
                    {club.category}
                  </Badge>
                  <h1 className="text-3xl sm:text-4xl font-black text-white mb-2 tracking-tight">
                    {club.name}
                  </h1>
                  <p className="text-lg text-slate-300">
                    {club.tagline}
                  </p>
                </div>

                {/* CTA */}
                <Button
                  size="lg"
                  onClick={onRegister}
                  className="w-full sm:w-auto"
                  style={{ 
                    background: `linear-gradient(135deg, ${club.color}, ${club.color}80)`,
                  }}
                >
                  Register Now
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Description */}
            <Card className="border-white/10">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold text-white mb-4">
                  About {club.shortName}
                </h2>
                <div className="space-y-4">
                  {club.fullDescription.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="text-slate-300 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Features */}
            <Card className="border-white/10">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold text-white mb-4">
                  What We Offer
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {club.features.map((feature, index) => (
                    <div 
                      key={index}
                      className="flex items-center gap-3 p-3 rounded-xl bg-white/5"
                    >
                      <CheckCircle 
                        className="w-5 h-5 flex-shrink-0" 
                        style={{ color: club.color }}
                      />
                      <span className="text-slate-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            {club.achievements && club.achievements.length > 0 && (
              <Card className="border-white/10">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Award className="w-5 h-5 text-amber-400" />
                    <h2 className="text-xl font-bold text-white">
                      Achievements
                    </h2>
                  </div>
                  <div className="space-y-3">
                    {club.achievements.map((achievement, index) => (
                      <div 
                        key={index}
                        className="flex items-start gap-3 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20"
                      >
                        <span className="text-amber-400 text-xl">🏆</span>
                        <span className="text-slate-300">{achievement}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Subsystems */}
            {club.subsystems && club.subsystems.length > 0 && (
              <Card className="border-white/10">
                <CardContent className="p-6">
                  <h2 className="text-xl font-bold text-white mb-4">
                    Subsystems
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {club.subsystems.map((subsystem, index) => (
                      <Badge 
                        key={index}
                        className="px-4 py-2 text-sm"
                        style={{ 
                          backgroundColor: `${club.color}20`,
                          color: club.color,
                        }}
                      >
                        {subsystem}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Team */}
            {club.team && club.team.length > 0 && (
              <Card className="border-white/10">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Users className="w-5 h-5" style={{ color: club.color }} />
                    <h2 className="text-lg font-bold text-white">
                      Team
                    </h2>
                  </div>
                  <div className="space-y-4">
                    {club.team.map((member, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div 
                          className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
                          style={{ background: `linear-gradient(135deg, ${club.color}, ${club.color}80)` }}
                        >
                          {member.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-white font-medium">{member.name}</p>
                          <p className="text-sm text-slate-400">{member.role}</p>
                        </div>
                        {member.instagram && (
                          <a
                            href={`https://instagram.com/${member.instagram}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-auto text-slate-400 hover:text-pink-400 transition-colors"
                          >
                            <Instagram className="w-5 h-5" />
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Contact */}
            {club.contact && (
              <Card className="border-white/10">
                <CardContent className="p-6">
                  <h2 className="text-lg font-bold text-white mb-4">
                    Contact
                  </h2>
                  <div className="space-y-3">
                    {club.contact.email && (
                      <a 
                        href={`mailto:${club.contact.email}`}
                        className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors"
                      >
                        <Mail className="w-5 h-5" style={{ color: club.color }} />
                        {club.contact.email}
                      </a>
                    )}
                    {club.contact.phone && club.contact.phone.length > 0 && (
                      <div className="space-y-2">
                        {club.contact.phone.map((phone, index) => (
                          <a 
                            key={index}
                            href={`tel:${phone}`}
                            className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors"
                          >
                            <Phone className="w-5 h-5" style={{ color: club.color }} />
                            {phone}
                          </a>
                        ))}
                      </div>
                    )}
                    {club.contact.instagram && (
                      <a 
                        href={`https://instagram.com/${club.contact.instagram}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 text-slate-300 hover:text-pink-400 transition-colors"
                      >
                        <Instagram className="w-5 h-5" style={{ color: club.color }} />
                        @{club.contact.instagram}
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Quick Actions */}
            <Card className="border-white/10">
              <CardContent className="p-6">
                <h2 className="text-lg font-bold text-white mb-4">
                  Quick Actions
                </h2>
                <div className="space-y-3">
                  <Button
                    className="w-full"
                    style={{ 
                      background: `linear-gradient(135deg, ${club.color}, ${club.color}80)`,
                    }}
                    onClick={onRegister}
                  >
                    Register for {club.shortName}
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full border-white/20 text-white hover:bg-white/10"
                    onClick={onBack}
                  >
                    Explore Other Clubs
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
