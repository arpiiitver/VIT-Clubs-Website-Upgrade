import { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { clubs } from './data/clubs';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import ClubsGrid from './sections/ClubsGrid';
import ClubDetail from './sections/ClubDetail';
import RegistrationForm from './sections/RegistrationForm';
import Login from './sections/Login';
import Signup from './sections/Signup';
import UserDashboard from './sections/UserDashboard';
import AdminPanel from './sections/AdminPanel';
import About from './sections/About';
import Footer from './sections/Footer';
import './App.css';

function AppContent() {
  const [view, setView] = useState('home'); // home, club, register, login, signup, dashboard, admin
  const [selectedClub, setSelectedClub] = useState(null);
  const [registeringClub, setRegisteringClub] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const { user, isLoading } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClubClick = (club) => {
    setSelectedClub(club);
    setView('club');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRegister = (club) => {
    if (!user) {
      setView('login');
      return;
    }
    setRegisteringClub(club);
    setView('register');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setSelectedClub(null);
    setRegisteringClub(null);
    setView('home');
  };

  const handleLogin = () => {
    setView('login');
  };

  const handleSignup = () => {
    setView('signup');
  };

  const handleDashboard = () => {
    setView('dashboard');
  };

  const handleAdmin = () => {
    setView('admin');
  };

  const handleRegistrationSuccess = () => {
    setView('dashboard');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Navbar 
        scrolled={scrolled} 
        onHomeClick={() => setView('home')}
        onLoginClick={handleLogin}
        onSignupClick={handleSignup}
        onDashboardClick={handleDashboard}
        onAdminClick={handleAdmin}
      />
      
      <main className="pt-16">
        {view === 'login' && (
          <Login 
            onBack={handleBack}
            onSignupClick={handleSignup}
            onLoginSuccess={() => setView('home')}
          />
        )}
        
        {view === 'signup' && (
          <Signup 
            onBack={handleBack}
            onLoginClick={handleLogin}
            onSignupSuccess={() => setView('login')}
          />
        )}
        
        {view === 'dashboard' && (
          <UserDashboard onBack={handleBack} />
        )}
        
        {view === 'admin' && (
          <AdminPanel onBack={handleBack} />
        )}
        
        {view === 'register' && (
          <RegistrationForm 
            club={registeringClub} 
            onBack={handleBack}
            onSuccess={handleRegistrationSuccess}
          />
        )}
        
        {view === 'club' && selectedClub && (
          <ClubDetail 
            club={selectedClub} 
            onBack={handleBack}
            onRegister={() => handleRegister(selectedClub)}
          />
        )}
        
        {view === 'home' && (
          <>
            <Hero />
            <ClubsGrid 
              clubs={clubs} 
              onClubClick={handleClubClick}
              onRegister={handleRegister}
            />
            <About />
          </>
        )}
      </main>
      
      <Footer />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
