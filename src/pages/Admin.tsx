import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Plus,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Settings,
  Shield,
  LayoutDashboard,
  Trash2,
  Save,
  ExternalLink,
} from 'lucide-react';
import { TourForm } from '@/components/admin/TourForm';
import { TourCard } from '@/components/admin/TourCard';
import { useTours } from '@/hooks/useTours';
import { useSiteSettings, SiteSettings } from '@/hooks/useSiteSettings';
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
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
  created_at: string;
}

type AdminTab = 'overview' | 'tours' | 'inquiries' | 'content' | 'security';

const STATUS_BADGE: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  confirmed: 'bg-blue-100 text-blue-800',
  completed: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
};

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => Boolean(getAdminToken()));
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);

  const { tours, addTour, updateTour, deleteTour } = useTours();
  const { settings, updateSettings } = useSiteSettings();
  const [draftSettings, setDraftSettings] = useState<SiteSettings>(settings);
  const [savingSettings, setSavingSettings] = useState(false);

  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingTour, setEditingTour] = useState<TourPackage | null>(null);

  const [currentPinInput, setCurrentPinInput] = useState('');
  const [newPinInput, setNewPinInput] = useState('');
  const [changingPin, setChangingPin] = useState(false);

  const { toast } = useToast();

  useEffect(() => {
    setDraftSettings(settings);
  }, [settings]);

  const loadInquiries = () => {
    apiFetch<Inquiry[]>('/api/inquiries')
      .then(setInquiries)
      .catch((err) => {
        if (err.message.toLowerCase().includes('token') || err.message.toLowerCase().includes('unauthorized')) {
          clearAdminToken();
          setIsAuthenticated(false);
        }
      });
  };

  useEffect(() => {
    if (!isAuthenticated) return;
    loadInquiries();
  }, [isAuthenticated]);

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

  const handleSaveTour = async (tour: TourPackage) => {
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

  const handleDeleteTour = async (id: string) => {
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

  const handleUpdateInquiryStatus = async (id: number, status: string) => {
    try {
      const updated = await apiFetch<Inquiry>(`/api/inquiries/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      setInquiries(prev => prev.map(i => (i.id === id ? updated : i)));
      toast({ title: 'Inquiry status updated' });
    } catch (err) {
      toast({
        title: 'Update failed',
        description: err instanceof Error ? err.message : 'Could not update inquiry',
        variant: 'destructive',
      });
    }
  };

  const handleDeleteInquiry = async (id: number) => {
    try {
      await apiFetch<void>(`/api/inquiries/${id}`, { method: 'DELETE' });
      setInquiries(prev => prev.filter(i => i.id !== id));
      toast({ title: 'Inquiry deleted' });
    } catch (err) {
      toast({
        title: 'Delete failed',
        description: err instanceof Error ? err.message : 'Could not delete inquiry',
        variant: 'destructive',
      });
    }
  };

  const handleSaveSettings = async () => {
    setSavingSettings(true);
    try {
      await updateSettings(draftSettings);
      toast({ title: 'Website content saved', description: 'Live site has been updated.' });
    } catch (err) {
      toast({
        title: 'Save failed',
        description: err instanceof Error ? err.message : 'Could not save settings',
        variant: 'destructive',
      });
    } finally {
      setSavingSettings(false);
    }
  };

  const handleChangePin = async (e: React.FormEvent) => {
    e.preventDefault();
    setChangingPin(true);
    try {
      await apiFetch('/api/auth/change-pin', {
        method: 'POST',
        body: JSON.stringify({ currentPin: currentPinInput, newPin: newPinInput }),
      });
      toast({ title: 'Admin PIN updated' });
      setCurrentPinInput('');
      setNewPinInput('');
    } catch (err) {
      toast({
        title: 'PIN update failed',
        description: err instanceof Error ? err.message : 'Could not update PIN',
        variant: 'destructive',
      });
    } finally {
      setChangingPin(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-muted flex items-center justify-center p-4">
        <div className="bg-card rounded-xl shadow-lg p-8 w-full max-w-sm text-center space-y-6">
          <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <Lock className="h-8 w-8 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-card-foreground">Dennel Travel Admin</h1>
            <p className="text-muted-foreground text-sm mt-1">Enter your Admin PIN to manage the website</p>
          </div>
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
              {isLoggingIn ? 'Verifying...' : 'Unlock Admin Portal'}
            </Button>
          </form>
        </div>
      </div>
    );
  }

  const pendingCount = inquiries.filter(i => i.status === 'pending').length;

  return (
    <div className="min-h-screen bg-muted">
      <header className="bg-card border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-bold text-lg text-foreground">Dennel Travel Admin</span>
            <Badge variant="secondary">Portal</Badge>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" asChild>
              <a href="https://denneltravelandtour.com" target="_blank" rel="noreferrer">
                <ExternalLink className="h-4 w-4 mr-1" />
                View Live Site
              </a>
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-1" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          <Button variant={activeTab === 'overview' ? 'default' : 'outline'} onClick={() => setActiveTab('overview')}>
            <LayoutDashboard className="h-4 w-4 mr-2" />
            Overview
          </Button>
          <Button variant={activeTab === 'tours' ? 'default' : 'outline'} onClick={() => setActiveTab('tours')}>
            <MapPin className="h-4 w-4 mr-2" />
            Tours ({tours.length})
          </Button>
          <Button variant={activeTab === 'inquiries' ? 'default' : 'outline'} onClick={() => setActiveTab('inquiries')}>
            <Mail className="h-4 w-4 mr-2" />
            Inquiries ({inquiries.length})
          </Button>
          <Button variant={activeTab === 'content' ? 'default' : 'outline'} onClick={() => setActiveTab('content')}>
            <Settings className="h-4 w-4 mr-2" />
            Site Content &amp; Contact
          </Button>
          <Button variant={activeTab === 'security' ? 'default' : 'outline'} onClick={() => setActiveTab('security')}>
            <Shield className="h-4 w-4 mr-2" />
            Security
          </Button>
        </div>

        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Total Tour Packages</CardDescription>
                  <CardTitle className="text-3xl">{tours.length}</CardTitle>
                </CardHeader>
                <CardContent>
                  <Button variant="link" className="px-0" onClick={() => setActiveTab('tours')}>
                    Manage Tours →
                  </Button>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Pending Inquiries</CardDescription>
                  <CardTitle className="text-3xl">{pendingCount}</CardTitle>
                </CardHeader>
                <CardContent>
                  <Button variant="link" className="px-0" onClick={() => setActiveTab('inquiries')}>
                    Review Inquiries →
                  </Button>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Services Listed</CardDescription>
                  <CardTitle className="text-3xl">{settings.services.length}</CardTitle>
                </CardHeader>
                <CardContent>
                  <Button variant="link" className="px-0" onClick={() => setActiveTab('content')}>
                    Edit Services →
                  </Button>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Team Members</CardDescription>
                  <CardTitle className="text-3xl">{settings.team.length}</CardTitle>
                </CardHeader>
                <CardContent>
                  <Button variant="link" className="px-0" onClick={() => setActiveTab('content')}>
                    Manage Team →
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* TOURS TAB */}
        {activeTab === 'tours' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold">Tour Packages</h2>
                <p className="text-muted-foreground text-sm">Add, edit, or remove tour packages shown on /tours</p>
              </div>
              <Button
                onClick={() => { setShowAddForm(true); setIsEditing(null); setEditingTour(null); }}
                disabled={Boolean(showAddForm || isEditing)}
              >
                <Plus className="h-4 w-4 mr-2" />
                Add New Tour
              </Button>
            </div>

            {(showAddForm || isEditing) && (
              <TourForm
                tour={editingTour}
                onSave={handleSaveTour}
                onCancel={() => { setIsEditing(null); setShowAddForm(false); setEditingTour(null); }}
              />
            )}

            <div className="grid gap-6">
              {tours.map((tour) => (
                <TourCard
                  key={tour.id}
                  tour={tour}
                  onEdit={(t) => { setEditingTour(t); setIsEditing(t.id); setShowAddForm(false); }}
                  onDelete={handleDeleteTour}
                  disabled={Boolean(isEditing || showAddForm)}
                />
              ))}
            </div>
          </div>
        )}

        {/* INQUIRIES TAB */}
        {activeTab === 'inquiries' && (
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
                    <CardTitle className="text-lg flex flex-wrap justify-between items-center gap-2">
                      <span>{inq.name} ({inq.email})</span>
                      <div className="flex items-center gap-2">
                        <Badge className={STATUS_BADGE[inq.status] || ''}>{inq.status}</Badge>
                        <span className="text-xs font-normal text-muted-foreground">
                          {new Date(inq.created_at).toLocaleString()}
                        </span>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 text-sm">
                    {inq.phone && <p><strong>Phone:</strong> {inq.phone}</p>}
                    {inq.tour_name && <p><strong>Tour:</strong> {inq.tour_name}</p>}
                    <p className="text-muted-foreground">{inq.message}</p>
                    <div className="flex flex-wrap items-center gap-3 pt-2 border-t">
                      <Select value={inq.status} onValueChange={(val) => handleUpdateInquiryStatus(inq.id, val)}>
                        <SelectTrigger className="w-40">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="confirmed">Confirmed</SelectItem>
                          <SelectItem value="completed">Completed</SelectItem>
                          <SelectItem value="cancelled">Cancelled</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button variant="destructive" size="sm" onClick={() => handleDeleteInquiry(inq.id)}>
                        <Trash2 className="h-4 w-4 mr-1" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        )}

        {/* SITE CONTENT (CMS) TAB */}
        {activeTab === 'content' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold">Website Content &amp; Contact Settings</h2>
                <p className="text-muted-foreground text-sm">Edit all sections of the public website</p>
              </div>
              <Button onClick={handleSaveSettings} disabled={savingSettings}>
                <Save className="h-4 w-4 mr-2" />
                {savingSettings ? 'Saving...' : 'Save All Changes'}
              </Button>
            </div>

            {/* Hero Section */}
            <Card>
              <CardHeader>
                <CardTitle>Hero Banner</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label>Headline</Label>
                  <Input
                    value={draftSettings.hero.headline}
                    onChange={(e) => setDraftSettings({ ...draftSettings, hero: { ...draftSettings.hero, headline: e.target.value } })}
                  />
                </div>
                <div>
                  <Label>Highlighted Text</Label>
                  <Input
                    value={draftSettings.hero.highlight}
                    onChange={(e) => setDraftSettings({ ...draftSettings, hero: { ...draftSettings.hero, highlight: e.target.value } })}
                  />
                </div>
                <div className="md:col-span-2">
                  <Label>Subtitle</Label>
                  <Textarea
                    value={draftSettings.hero.subtitle}
                    onChange={(e) => setDraftSettings({ ...draftSettings, hero: { ...draftSettings.hero, subtitle: e.target.value } })}
                  />
                </div>
                <div>
                  <Label>Tagline</Label>
                  <Input
                    value={draftSettings.hero.tagline}
                    onChange={(e) => setDraftSettings({ ...draftSettings, hero: { ...draftSettings.hero, tagline: e.target.value } })}
                  />
                </div>
                <div>
                  <Label>Background Image URL</Label>
                  <Input
                    value={draftSettings.hero.backgroundImage}
                    onChange={(e) => setDraftSettings({ ...draftSettings, hero: { ...draftSettings.hero, backgroundImage: e.target.value } })}
                  />
                </div>
              </CardContent>
            </Card>

            {/* About Section */}
            <Card>
              <CardHeader>
                <CardTitle>About Section</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Section Title</Label>
                  <Input
                    value={draftSettings.about.title}
                    onChange={(e) => setDraftSettings({ ...draftSettings, about: { ...draftSettings.about, title: e.target.value } })}
                  />
                </div>
                <div>
                  <Label>Paragraph 1</Label>
                  <Textarea
                    value={draftSettings.about.paragraph1}
                    onChange={(e) => setDraftSettings({ ...draftSettings, about: { ...draftSettings.about, paragraph1: e.target.value } })}
                  />
                </div>
                <div>
                  <Label>Paragraph 2</Label>
                  <Textarea
                    value={draftSettings.about.paragraph2}
                    onChange={(e) => setDraftSettings({ ...draftSettings, about: { ...draftSettings.about, paragraph2: e.target.value } })}
                  />
                </div>
                <div>
                  <Label>About Image URL</Label>
                  <Input
                    value={draftSettings.about.image}
                    onChange={(e) => setDraftSettings({ ...draftSettings, about: { ...draftSettings.about, image: e.target.value } })}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Contact & WhatsApp */}
            <Card>
              <CardHeader>
                <CardTitle>Contact &amp; WhatsApp Settings</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label>Contact Email</Label>
                  <Input
                    value={draftSettings.contact.email}
                    onChange={(e) => setDraftSettings({ ...draftSettings, contact: { ...draftSettings.contact, email: e.target.value } })}
                  />
                </div>
                <div>
                  <Label>Primary WhatsApp Number (digits only, e.g. 233203446999)</Label>
                  <Input
                    value={draftSettings.contact.whatsappPrimary}
                    onChange={(e) => setDraftSettings({ ...draftSettings, contact: { ...draftSettings.contact, whatsappPrimary: e.target.value } })}
                  />
                </div>
                <div>
                  <Label>Phone Numbers (comma-separated)</Label>
                  <Input
                    value={draftSettings.contact.phones.join(', ')}
                    onChange={(e) => setDraftSettings({
                      ...draftSettings,
                      contact: { ...draftSettings.contact, phones: e.target.value.split(',').map(s => s.trim()).filter(Boolean) },
                    })}
                  />
                </div>
                <div>
                  <Label>Office Address Lines (comma-separated)</Label>
                  <Input
                    value={draftSettings.contact.officeLines.join(', ')}
                    onChange={(e) => setDraftSettings({
                      ...draftSettings,
                      contact: { ...draftSettings.contact, officeLines: e.target.value.split(',').map(s => s.trim()).filter(Boolean) },
                    })}
                  />
                </div>
                <div className="md:col-span-2">
                  <Label>Opening Hours (comma-separated)</Label>
                  <Input
                    value={draftSettings.contact.hoursLines.join(', ')}
                    onChange={(e) => setDraftSettings({
                      ...draftSettings,
                      contact: { ...draftSettings.contact, hoursLines: e.target.value.split(',').map(s => s.trim()).filter(Boolean) },
                    })}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Services */}
            <Card>
              <CardHeader>
                <CardTitle>Services</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {draftSettings.services.map((svc, idx) => (
                  <div key={idx} className="p-4 border rounded-lg grid gap-3 md:grid-cols-2">
                    <div>
                      <Label>Service Title</Label>
                      <Input
                        value={svc.title}
                        onChange={(e) => {
                          const next = [...draftSettings.services];
                          next[idx] = { ...svc, title: e.target.value };
                          setDraftSettings({ ...draftSettings, services: next });
                        }}
                      />
                    </div>
                    <div>
                      <Label>Features (comma-separated)</Label>
                      <Input
                        value={svc.features.join(', ')}
                        onChange={(e) => {
                          const next = [...draftSettings.services];
                          next[idx] = { ...svc, features: e.target.value.split(',').map(s => s.trim()).filter(Boolean) };
                          setDraftSettings({ ...draftSettings, services: next });
                        }}
                      />
                    </div>
                    <div className="md:col-span-2">
                      <Label>Description</Label>
                      <Input
                        value={svc.description}
                        onChange={(e) => {
                          const next = [...draftSettings.services];
                          next[idx] = { ...svc, description: e.target.value };
                          setDraftSettings({ ...draftSettings, services: next });
                        }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Team */}
            <Card>
              <CardHeader>
                <CardTitle>Team Members</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {draftSettings.team.map((member, idx) => (
                  <div key={idx} className="p-4 border rounded-lg grid gap-3 md:grid-cols-2">
                    <div>
                      <Label>Name</Label>
                      <Input
                        value={member.name}
                        onChange={(e) => {
                          const next = [...draftSettings.team];
                          next[idx] = { ...member, name: e.target.value };
                          setDraftSettings({ ...draftSettings, team: next });
                        }}
                      />
                    </div>
                    <div>
                      <Label>Role</Label>
                      <Input
                        value={member.role}
                        onChange={(e) => {
                          const next = [...draftSettings.team];
                          next[idx] = { ...member, role: e.target.value };
                          setDraftSettings({ ...draftSettings, team: next });
                        }}
                      />
                    </div>
                    <div>
                      <Label>Specialties (comma-separated)</Label>
                      <Input
                        value={member.specialties.join(', ')}
                        onChange={(e) => {
                          const next = [...draftSettings.team];
                          next[idx] = { ...member, specialties: e.target.value.split(',').map(s => s.trim()).filter(Boolean) };
                          setDraftSettings({ ...draftSettings, team: next });
                        }}
                      />
                    </div>
                    <div>
                      <Label>Photo URL</Label>
                      <Input
                        value={member.image}
                        onChange={(e) => {
                          const next = [...draftSettings.team];
                          next[idx] = { ...member, image: e.target.value };
                          setDraftSettings({ ...draftSettings, team: next });
                        }}
                      />
                    </div>
                    <div className="md:col-span-2">
                      <Label>Bio</Label>
                      <Textarea
                        value={member.description}
                        onChange={(e) => {
                          const next = [...draftSettings.team];
                          next[idx] = { ...member, description: e.target.value };
                          setDraftSettings({ ...draftSettings, team: next });
                        }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}

        {/* SECURITY TAB */}
        {activeTab === 'security' && (
          <Card className="max-w-md">
            <CardHeader>
              <CardTitle>Change Admin PIN</CardTitle>
              <CardDescription>Update the PIN used to unlock this Admin Portal</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleChangePin} className="space-y-4">
                <div>
                  <Label>Current PIN</Label>
                  <Input
                    type="password"
                    value={currentPinInput}
                    onChange={(e) => setCurrentPinInput(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label>New PIN (min 4 characters)</Label>
                  <Input
                    type="password"
                    minLength={4}
                    value={newPinInput}
                    onChange={(e) => setNewPinInput(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" disabled={changingPin}>
                  {changingPin ? 'Updating...' : 'Update PIN'}
                </Button>
              </form>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Admin;
