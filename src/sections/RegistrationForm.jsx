import { useState } from 'react';
import { ArrowLeft, CheckCircle, Loader2, Users } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { useAuth } from '../hooks/useAuth';
import { clubs } from '../data/clubs';

export default function RegistrationForm({ club, onBack, onSuccess }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  const { user } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!club) {
      setError('Please select a club');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('api/registrations/create.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: user.id,
          club_id: club.id,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setIsSuccess(true);
      } else {
        setError(data.message || 'Failed to register. Please try again.');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedClub = club;

  if (isSuccess) {
    return (
      <section className="py-20 min-h-screen flex items-center justify-center">
        <Card className="border-white/10 max-w-md w-full mx-4">
          <CardContent className="p-8 text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-green-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Registration Submitted!
            </h2>
            <p className="text-slate-400 mb-6">
              Your registration for <span className="text-white font-medium">{selectedClub?.name}</span> has been submitted. 
              You can check the status in your dashboard.
            </p>
            <div className="space-y-3">
              <Button 
                className="w-full bg-indigo-500 hover:bg-indigo-600"
                onClick={onSuccess}
              >
                Go to Dashboard
              </Button>
              <Button 
                variant="outline" 
                className="w-full border-white/20 text-white hover:bg-white/10"
                onClick={onBack}
              >
                Back to Clubs
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    );
  }

  return (
    <section className="py-12 min-h-screen flex items-center justify-center">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 w-full max-w-lg mx-auto px-4">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-6 text-slate-400 hover:text-white hover:bg-white/10"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <Card className="border-white/10">
          <CardHeader className="text-center pb-2">
            <div 
              className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center"
              style={{ 
                background: selectedClub 
                  ? `linear-gradient(135deg, ${selectedClub.color}, ${selectedClub.color}80)`
                  : 'linear-gradient(135deg, #6366f1, #8b5cf6)'
              }}
            >
              <Users className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white">
              Club Registration
            </h1>
            <p className="text-slate-400 mt-1">
              {selectedClub 
                ? `Register for ${selectedClub.name}`
                : 'Select a club to register'
              }
            </p>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                  {error}
                </div>
              )}

              {/* User Info Display */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h3 className="text-sm font-medium text-slate-400 mb-3">Your Information</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-slate-500">Name:</span>
                    <p className="text-white">{user?.name}</p>
                  </div>
                  <div>
                    <span className="text-slate-500">Email:</span>
                    <p className="text-white">{user?.email}</p>
                  </div>
                  <div>
                    <span className="text-slate-500">PRN:</span>
                    <p className="text-white">{user?.prn}</p>
                  </div>
                  <div>
                    <span className="text-slate-500">Year:</span>
                    <p className="text-white">{user?.year}</p>
                  </div>
                </div>
              </div>

              {/* Club Selection */}
              {!club && (
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">
                    Select Club
                  </label>
                  <select
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/50 appearance-none"
                    onChange={(e) => {/* handle club selection */}}
                  >
                    <option value="" className="bg-slate-800">Choose a club</option>
                    {clubs.map((c) => (
                      <option key={c.id} value={c.id} className="bg-slate-800">
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Club Info */}
              {selectedClub && (
                <div 
                  className="p-4 rounded-xl border"
                  style={{ 
                    backgroundColor: `${selectedClub.color}10`,
                    borderColor: `${selectedClub.color}30`,
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ background: `linear-gradient(135deg, ${selectedClub.color}, ${selectedClub.color}80)` }}
                    >
                      <span className="text-white font-bold">{selectedClub.shortName.charAt(0)}</span>
                    </div>
                    <div>
                      <h4 className="text-white font-medium">{selectedClub.name}</h4>
                      <p className="text-sm text-slate-400">{selectedClub.category}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full"
                disabled={isSubmitting}
                style={{ 
                  background: selectedClub 
                    ? `linear-gradient(135deg, ${selectedClub.color}, ${selectedClub.color}80)`
                    : 'linear-gradient(135deg, #6366f1, #8b5cf6)'
                }}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  'Submit Registration'
                )}
              </Button>

              <p className="text-center text-sm text-slate-500">
                Your registration will be reviewed by the club admin.
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
