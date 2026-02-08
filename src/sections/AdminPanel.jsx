import { useState, useEffect } from 'react';
import { ArrowLeft, Loader2, CheckCircle, XCircle, Users, Filter, Search } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { clubs } from '../data/clubs';

const statusConfig = {
  pending: {
    label: 'Pending',
    className: 'status-pending',
  },
  accepted: {
    label: 'Accepted',
    className: 'status-accepted',
  },
  rejected: {
    label: 'Rejected',
    className: 'status-rejected',
  },
};

export default function AdminPanel({ onBack }) {
  const [registrations, setRegistrations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterClub, setFilterClub] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [actionInProgress, setActionInProgress] = useState(null);

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    try {
      const response = await fetch('api/registrations/all.php');
      const data = await response.json();

      if (data.success) {
        setRegistrations(data.registrations);
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Failed to load registrations');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAction = async (registrationId, action) => {
    setActionInProgress(registrationId);

    try {
      const response = await fetch('api/registrations/update.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          registration_id: registrationId,
          status: action,
        }),
      });

      const data = await response.json();

      if (data.success) {
        // Update local state
        setRegistrations((prev) =>
          prev.map((reg) =>
            reg.id === registrationId ? { ...reg, status: action } : reg
          )
        );
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Failed to update registration');
    } finally {
      setActionInProgress(null);
    }
  };

  const filteredRegistrations = registrations.filter((reg) => {
    const matchesStatus = filterStatus === 'all' || reg.status === filterStatus;
    const matchesClub = filterClub === 'all' || reg.club_id === filterClub;
    const matchesSearch =
      reg.user_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reg.user_email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reg.user_prn?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesClub && matchesSearch;
  });

  if (isLoading) {
    return (
      <section className="py-20 min-h-screen flex items-center justify-center">
        <div className="flex items-center gap-3">
          <Loader2 className="w-6 h-6 animate-spin text-indigo-400" />
          <span className="text-slate-400">Loading registrations...</span>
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

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-black text-white mb-2">
              Admin <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">Panel</span>
            </h1>
            <p className="text-slate-400">
              Manage club registrations and applications
            </p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20">
            <Users className="w-5 h-5 text-amber-400" />
            <span className="text-amber-400 font-medium">
              {registrations.filter((r) => r.status === 'pending').length} Pending
            </span>
          </div>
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

        {/* Filters */}
        <Card className="border-white/10 mb-6">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <Input
                  type="text"
                  placeholder="Search by name, email, or PRN..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12"
                />
              </div>

              {/* Status Filter */}
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-indigo-500 appearance-none"
              >
                <option value="all" className="bg-slate-800">All Status</option>
                <option value="pending" className="bg-slate-800">Pending</option>
                <option value="accepted" className="bg-slate-800">Accepted</option>
                <option value="rejected" className="bg-slate-800">Rejected</option>
              </select>

              {/* Club Filter */}
              <select
                value={filterClub}
                onChange={(e) => setFilterClub(e.target.value)}
                className="px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-indigo-500 appearance-none"
              >
                <option value="all" className="bg-slate-800">All Clubs</option>
                {clubs.map((club) => (
                  <option key={club.id} value={club.id} className="bg-slate-800">
                    {club.name}
                  </option>
                ))}
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Registrations Table */}
        <Card className="border-white/10">
          <CardHeader className="border-b border-white/10">
            <h3 className="text-lg font-bold text-white">
              Registration Applications ({filteredRegistrations.length})
            </h3>
          </CardHeader>
          <CardContent className="p-0">
            {filteredRegistrations.length === 0 ? (
              <div className="p-12 text-center">
                <Filter className="w-12 h-12 mx-auto mb-4 text-slate-500" />
                <p className="text-slate-400">No registrations match your filters</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left p-4 text-sm font-medium text-slate-400">Student</th>
                      <th className="text-left p-4 text-sm font-medium text-slate-400">Club</th>
                      <th className="text-left p-4 text-sm font-medium text-slate-400">Status</th>
                      <th className="text-left p-4 text-sm font-medium text-slate-400">Date</th>
                      <th className="text-left p-4 text-sm font-medium text-slate-400">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRegistrations.map((reg) => {
                      const status = statusConfig[reg.status];
                      const club = clubs.find((c) => c.id === reg.club_id);

                      return (
                        <tr key={reg.id} className="border-b border-white/5 hover:bg-white/5">
                          <td className="p-4">
                            <div>
                              <p className="text-white font-medium">{reg.user_name}</p>
                              <p className="text-sm text-slate-400">{reg.user_email}</p>
                              <p className="text-xs text-slate-500">PRN: {reg.user_prn}</p>
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <div 
                                className="w-8 h-8 rounded-lg flex items-center justify-center"
                                style={{ 
                                  background: club 
                                    ? `linear-gradient(135deg, ${club.color}, ${club.color}80)`
                                    : 'linear-gradient(135deg, #6366f1, #8b5cf6)'
                                }}
                              >
                                <span className="text-white text-xs font-bold">
                                  {club?.shortName.charAt(0) || '?'}
                                </span>
                              </div>
                              <span className="text-white">{club?.name || 'Unknown'}</span>
                            </div>
                          </td>
                          <td className="p-4">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${status.className}`}>
                              {status.label}
                            </span>
                          </td>
                          <td className="p-4 text-slate-400">
                            {new Date(reg.created_at).toLocaleDateString()}
                          </td>
                          <td className="p-4">
                            {reg.status === 'pending' ? (
                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  onClick={() => handleAction(reg.id, 'accepted')}
                                  disabled={actionInProgress === reg.id}
                                  className="bg-green-500 hover:bg-green-600"
                                >
                                  {actionInProgress === reg.id ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                  ) : (
                                    <>
                                      <CheckCircle className="w-4 h-4 mr-1" />
                                      Accept
                                    </>
                                  )}
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleAction(reg.id, 'rejected')}
                                  disabled={actionInProgress === reg.id}
                                  className="border-red-500/50 text-red-400 hover:bg-red-500/10"
                                >
                                  <XCircle className="w-4 h-4 mr-1" />
                                  Reject
                                </Button>
                              </div>
                            ) : (
                              <span className="text-slate-500 text-sm">
                                {reg.status === 'accepted' ? '✓ Accepted' : '✗ Rejected'}
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
