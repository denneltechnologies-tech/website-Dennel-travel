import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Lock, LogOut, Mail } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { TourForm } from '@/components/admin/TourForm';
import { TourCard } from '@/components/admin/TourCard';
import { useTours } from '@/hooks/useTours';
import { TourPackage } from '@/types/tour';
import { apiFetch, getAdminToken, setAdminToken, clearAdminToken } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';

interface Inquiry {
  id: number;
  name: string;
  email: string;
  phone?: string;
  message: string;
  tour_name?: string;
  created_at: string;
}

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => Boolean(getAdminToken()));
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [activeTab, setActiveTab] = useState<'tours' | 'inquiries'>('tours');
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);

  const { tours, addTour, updateTour, deleteTour } = useTours();
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingTour, setEditingTour] = useState<TourPackage | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (!isAuthenticated || activeTab !== 'inquiries') return;
    apiFetch<Inquiry[]>('/api/inquiries')
      .then(setInquiries)
      .catch((err) => {
        if (err.message.toLowerCase().includes('token') || err.message.toLowerCase().includes('unauthorized')) {
          clearAdminToken();
          setIsAuthenticated(false);
        }
      });
  }, [isAuthenticated, activeTab]);

  const handlePinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    try {
      const { token } = await apiFetch<{ token: string }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ pin }),
      });
      setAdminToken(token);
      setIsAuthenticated(true);
      setPinError(false);
      setPin('');
    } catch {
      setPinError(true);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    clearAdminToken();
    setIsAuthenticated(false);
  };

  const handleSave = async (tour: TourPackage) => {
    try {
      if (isEditing) {
        await updateTour(isEditing, tour);
        setIsEditing(null);
        toast({ title: 'Tour updated', description: `${tour.name} has been saved.` });
      } else {
        await addTour(tour);
        setShowAddForm(false);
        toast({ title: 'Tour created', description: `${tour.name} has been added.` });
      }
      setEditingTour(null);
    } catch (err) {
      toast({
        title: 'Save failed',
        description: err instanceof Error ? err.message : 'Could not save tour',
        variant: 'destructive',
      });
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTour(id);
      toast({ title: 'Tour deleted' });
    } catch (err) {
      toast({
        title: 'Delete failed',
        description: err instanceof Error ? err.message : 'Could not delete tour',
        variant: 'destructive',
      });
    }
  };

  const handleEdit = (tour: TourPackage) => {
    setEditingTour(tour);
    setIsEditing(tour.id);
    setShowAddForm(false);
  };

  const handleCancel = () => {
    setIsEditing(null);
    setShowAddForm(false);
    setEditingTour(null);
  };

  const handleAddNew = () => {
    setShowAddForm(true);
    setIsEditing(null);
    setEditingTour(null);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-muted">
        <Navigation />
        <div className="pt-20 pb-16 flex items-center justify-center min-h-screen">
          <div className="bg-card rounded-xl shadow-lg p-8 w-full max-w-sm text-center space-y-6">
            <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Lock className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-card-foreground">Admin Access</h1>
            <p className="text-muted-foreground text-sm">Enter PIN to continue</p>
            <form onSubmit={handlePinSubmit} className="space-y-4">
              <Input
                type="password"
                maxLength={12}
                placeholder="Enter PIN"
                value={pin}
                onChange={(e) => { setPin(e.target.value); setPinError(false); }}
                className={`text-center text-2xl tracking-widest ${pinError ? 'border-destructive' : ''}`}
              />
              {pinError && <p className="text-destructive text-sm">Incorrect PIN</p>}
              <Button type="submit" className="w-full" disabled={isLoggingIn}>
                {isLoggingIn ? 'Verifying...' : 'Unlock'}
              </Button>
            </form>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted">
      <Navigation />

      <div className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
            <div>
              <h1 className="text-4xl font-bold text-foreground">Admin Dashboard</h1>
              <p className="text-muted-foreground mt-2">Manage tour packages and customer inquiries</p>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant={activeTab === 'tours' ? 'default' : 'outline'}
                onClick={() => setActiveTab('tours')}
              >
                Tours ({tours.length})
              </Button>
              <Button
                variant={activeTab === 'inquiries' ? 'default' : 'outline'}
                onClick={() => setActiveTab('inquiries')}
              >
                <Mail className="h-4 w-4 mr-2" />
                Inquiries
              </Button>
              {activeTab === 'tours' && (
                <Button
                  onClick={handleAddNew}
                  className="flex items-center space-x-2"
                  disabled={Boolean(showAddForm || isEditing)}
                >
                  <Plus className="h-4 w-4" />
                  <span>Add New Tour</span>
                </Button>
              )}
              <Button variant="ghost" onClick={handleLogout} title="Log out">
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {activeTab === 'tours' ? (
            <>
              {(showAddForm || isEditing) && (
                <TourForm
                  tour={editingTour}
                  onSave={handleSave}
                  onCancel={handleCancel}
                />
              )}

              <div className="grid gap-6">
                {tours.map((tour) => (
                  <TourCard
                    key={tour.id}
                    tour={tour}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    disabled={Boolean(isEditing || showAddForm)}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="grid gap-4">
              {inquiries.length === 0 ? (
                <Card>
                  <CardContent className="p-8 text-center text-muted-foreground">
                    No inquiries submitted yet.
                  </CardContent>
                </Card>
              ) : (
                inquiries.map((inq) => (
                  <Card key={inq.id}>
                    <CardHeader>
                      <CardTitle className="text-lg flex justify-between items-center">
                        <span>{inq.name} ({inq.email})</span>
                        <span className="text-xs font-normal text-muted-foreground">
                          {new Date(inq.created_at).toLocaleString()}
                        </span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm">
                      {inq.phone && <p><strong>Phone:</strong> {inq.phone}</p>}
                      {inq.tour_name && <p><strong>Tour:</strong> {inq.tour_name}</p>}
                      <p className="text-muted-foreground">{inq.message}</p>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Admin;
