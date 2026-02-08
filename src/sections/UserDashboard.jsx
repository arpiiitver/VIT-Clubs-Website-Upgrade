import { useState, useEffect } from 'react';
import { ArrowLeft, Loader2, Calendar, Building, CheckCircle, XCircle, Clock } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useAuth } from '../hooks/useAuth';
import { clubs } from '../data/clubs';

const statusConfig = {
  pending: {
    label: 'Pending',
    icon: Clock,
    className: 'status-pending',
    description: 'Your application is under review',
  },
  accepted: {
    label: 'Accepted',
    icon: CheckCircle,
    className: 'status-accepted',
    description: 'Welcome to the club!',
  },
  rejected: {
    label: 'Rejected',
    icon: XCircle,
    className: 'status-rejected',
    description: 'Unfortunately, your application was not accepted',
  },
};

export default function UserDashboard({ onBack }) {
  const [registrations, setRegistrations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    try {
      const response = await fetch(`api/registrations/user.php?user_id=${user.id}`);
      const data = await response.json();

      if (data.success) {
        // Merge with club data
        const merged = data.registrations.map((reg) => {
          const club = clubs.find((c) => c.id === reg.club_id);
          return { ...reg, club };
        });
        setRegistrations(merged);
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Failed to load registrations');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <section className="py-20 min-h-screen flex items-center justify-center">
        <div className="flex items-center gap-3">
          <Loader2 className="w-6 h-6 animate-spin text-indigo-400" />
          <span className="text-slate-400">Loading your registrations...</span>
        </div>
      </section>
    );
  }

  return (
    <section className="py-8 min-h-screen">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-6 text-slate-400 hover:text-white hover:bg-white/10"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-white mb-2">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Registrations</span>
          </h1>
          <p className="text-slate-400">
            Track your club applications and their status
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400">
            {error}
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <Card className="border-white/10">
            <CardContent className="p-4">
              <p className="text-3xl font-bold text-white">{registrations.length}</p>
              <p className="text-sm text-slate-400">Total Applications</p>
            </CardContent>
          </Card>
          <Card className="border-white/10">
            <CardContent className="p-4">
              <p className="text-3xl font-bold text-yellow-400">
                {registrations.filter((r) => r.status === 'pending').length}
              </p>
              <p className="text-sm text-slate-400">Pending</p>
            </CardContent>
          </Card>
          <Card className="border-white/10">
            <CardContent className="p-4">
              <p className="text-3xl font-bold text-green-400">
                {registrations.filter((r) => r.status === 'accepted').length}
              </p>
              <p className="text-sm text-slate-400">Accepted</p>
            </CardContent>
          </Card>
          <Card className="border-white/10">
            <CardContent className="p-4">
              <p className="text-3xl font-bold text-red-400">
                {registrations.filter((r) => r.status === 'rejected').length}
              </p>
              <p className="text-sm text-slate-400">Rejected</p>
            </CardContent>
          </Card>
        </div>

        {/* Registrations List */}
        {registrations.length === 0 ? (
          <Card className="border-white/10">
            <CardContent className="p-12 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/5 flex items-center justify-center">
                <Calendar className="w-8 h-8 text-slate-500" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                No registrations yet
              </h3>
              <p className="text-slate-400 mb-6">
                You haven't registered for any clubs yet. Explore our clubs and join the ones that interest you!
              </p>
              <Button onClick={onBack} className="bg-indigo-500 hover:bg-indigo-600">
                Explore Clubs
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {registrations.map((registration) => {
              const status = statusConfig[registration.status];
              const StatusIcon = status.icon;
              const club = registration.club;

              return (
                <Card key={registration.id} className="border-white/10 overflow-hidden">
                  <CardContent className="p-0">
                    <div className="flex flex-col sm:flex-row">
                      {/* Club Color Bar */}
                      <div 
                        className="w-full sm:w-2 h-2 sm:h-auto"
                        style={{ backgroundColor: club?.color || '#6366f1' }}
                      />
                      
                      <div className="flex-1 p-6">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          {/* Club Info */}
                          <div className="flex items-center gap-4">
                            <div 
                              className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                              style={{ 
                                background: club 
                                  ? `linear-gradient(135deg, ${club.color}, ${club.color}80)`
                                  : 'linear-gradient(135deg, #6366f1, #8b5cf6)'
                              }}
                            >
                              <span className="text-white font-bold text-lg">
                                {club?.shortName.charAt(0) || '?'}
                              </span>
                            </div>
                            <div>
                              <h3 className="text-lg font-bold text-white">
                                {club?.name || 'Unknown Club'}
                              </h3>
                              <div className="flex items-center gap-2 text-sm text-slate-400">
                                <Building className="w-4 h-4" />
                                {club?.category}
                              </div>
                            </div>
                          </div>

                          {/* Status */}
                          <div className="flex items-center gap-4">
                            <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${status.className}`}>
                              <StatusIcon className="w-4 h-4" />
                              <span className="font-medium">{status.label}</span>
                            </div>
                          </div>
                        </div>

                        {/* Status Description */}
                        <p className="mt-4 text-sm text-slate-400">
                          {status.description}
                        </p>

                        {/* Registration Date */}
                        <p className="mt-2 text-xs text-slate-500">
                          Applied on {new Date(registration.created_at).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
