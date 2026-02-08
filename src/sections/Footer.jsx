import { Instagram, Twitter, Linkedin, Youtube, Mail, Phone, MapPin, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ];

  const quickLinks = [
    { label: 'Home', href: '#' },
    { label: 'Clubs', href: '#clubs-section' },
    { label: 'About', href: '#about-section' },
    { label: 'Register', href: '#' },
  ];

  const clubLinks = [
    { label: 'EPEC', href: '#' },
    { label: 'GDSC', href: '#' },
    { label: 'Antariksh', href: '#' },
    { label: 'Sports', href: '#' },
    { label: 'Zephyr', href: '#' },
    { label: 'TRF', href: '#' },
    { label: 'Veloce Racing', href: '#' },
    { label: 'Vishwa Forum', href: '#' },
  ];

  return (
    <footer className="bg-slate-950 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <span className="text-white font-bold text-lg">V</span>
              </div>
              <span className="text-white font-semibold text-lg tracking-tight">
                VIT Clubs
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Discover your passion, build lifelong friendships, and create 
              unforgettable memories at VIT's vibrant club community.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                    aria-label={social.label}
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Clubs */}
          <div>
            <h3 className="text-white font-semibold mb-4">Our Clubs</h3>
            <ul className="space-y-2">
              {clubLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-400 text-sm">
                  Vishwakarma Institute of Technology,<br />
                  Pune, Maharashtra, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-indigo-400 flex-shrink-0" />
                <a 
                  href="mailto:vclub@vit.edu"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  vclub@vit.edu
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-indigo-400 flex-shrink-0" />
                <a 
                  href="tel:+911234567890"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  +91-1234567890
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm text-center sm:text-left">
            © {currentYear} VIT Clubs. All rights reserved.
          </p>
          <p className="text-slate-500 text-sm flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-400 fill-red-400" /> by VIT Students
          </p>
        </div>
      </div>
    </footer>
  );
}
