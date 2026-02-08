import { useState } from 'react';
import { Menu, X, User, LayoutDashboard, Shield, LogOut } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useAuth } from '../hooks/useAuth';

export default function Navbar({ 
  scrolled, 
  onHomeClick,
  onLoginClick,
  onSignupClick,
  onDashboardClick,
  onAdminClick,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    onHomeClick();
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-slate-900/95 backdrop-blur-md shadow-lg border-b border-white/5' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button 
            onClick={onHomeClick}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center transform group-hover:scale-110 transition-transform shadow-lg shadow-indigo-500/30">
              <span className="text-white font-bold text-lg">V</span>
            </div>
            <span className="text-white font-semibold text-lg hidden sm:block tracking-tight">
              VIT Clubs
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            <Button
              variant="ghost"
              onClick={onHomeClick}
              className="text-slate-400 hover:text-white hover:bg-white/10"
            >
              Home
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                onHomeClick();
                setTimeout(() => {
                  document.getElementById('clubs-section')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="text-slate-400 hover:text-white hover:bg-white/10"
            >
              Clubs
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                onHomeClick();
                setTimeout(() => {
                  document.getElementById('about-section')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="text-slate-400 hover:text-white hover:bg-white/10"
            >
              About
            </Button>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-2">
            {user ? (
              <>
                <Button
                  variant="ghost"
                  onClick={onDashboardClick}
                  className="text-slate-400 hover:text-white hover:bg-white/10"
                >
                  <LayoutDashboard className="w-4 h-4 mr-2" />
                  My Registrations
                </Button>
                
                {user.isAdmin && (
                  <Button
                    variant="ghost"
                    onClick={onAdminClick}
                    className="text-amber-400 hover:text-amber-300 hover:bg-amber-500/10"
                  >
                    <Shield className="w-4 h-4 mr-2" />
                    Admin
                  </Button>
                )}
                
                <div className="flex items-center gap-2 ml-2 pl-2 border-l border-white/10">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                    <span className="text-white text-sm font-medium">
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleLogout}
                    className="text-slate-400 hover:text-red-400 hover:bg-red-500/10"
                  >
                    <LogOut className="w-4 h-4" />
                  </Button>
                </div>
              </>
            ) : (
              <>
                <Button
                  variant="ghost"
                  onClick={onLoginClick}
                  className="text-slate-400 hover:text-white hover:bg-white/10"
                >
                  <User className="w-4 h-4 mr-2" />
                  Login
                </Button>
                <Button
                  onClick={onSignupClick}
                  className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700"
                >
                  Sign Up
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-slate-400 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900/98 backdrop-blur-md border-t border-white/10">
          <div className="px-4 py-4 space-y-2">
            <Button
              variant="ghost"
              onClick={() => {
                onHomeClick();
                setMobileMenuOpen(false);
              }}
              className="w-full text-left text-slate-400 hover:text-white hover:bg-white/10 justify-start"
            >
              Home
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                onHomeClick();
                setMobileMenuOpen(false);
                setTimeout(() => {
                  document.getElementById('clubs-section')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="w-full text-left text-slate-400 hover:text-white hover:bg-white/10 justify-start"
            >
              Clubs
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                onHomeClick();
                setMobileMenuOpen(false);
                setTimeout(() => {
                  document.getElementById('about-section')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="w-full text-left text-slate-400 hover:text-white hover:bg-white/10 justify-start"
            >
              About
            </Button>
            
            {user ? (
              <>
                <div className="pt-2 border-t border-white/10">
                  <div className="flex items-center gap-3 px-3 py-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                      <span className="text-white text-sm font-medium">
                        {user.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <span className="text-white">{user.name}</span>
                  </div>
                  <Button
                    variant="ghost"
                    onClick={() => {
                      onDashboardClick();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full text-left text-slate-400 hover:text-white hover:bg-white/10 justify-start"
                  >
                    <LayoutDashboard className="w-4 h-4 mr-2" />
                    My Registrations
                  </Button>
                  {user.isAdmin && (
                    <Button
                      variant="ghost"
                      onClick={() => {
                        onAdminClick();
                        setMobileMenuOpen(false);
                      }}
                      className="w-full text-left text-amber-400 hover:text-amber-300 hover:bg-amber-500/10 justify-start"
                    >
                      <Shield className="w-4 h-4 mr-2" />
                      Admin Panel
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    onClick={() => {
                      handleLogout();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full text-left text-red-400 hover:text-red-300 hover:bg-red-500/10 justify-start"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </Button>
                </div>
              </>
            ) : (
              <div className="pt-2 border-t border-white/10 space-y-2">
                <Button
                  variant="ghost"
                  onClick={() => {
                    onLoginClick();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left text-slate-400 hover:text-white hover:bg-white/10 justify-start"
                >
                  Login
                </Button>
                <Button
                  onClick={() => {
                    onSignupClick();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full bg-gradient-to-r from-indigo-500 to-purple-600"
                >
                  Sign Up
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
