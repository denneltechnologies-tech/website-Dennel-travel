import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Plus, Lock, LogOut, Mail, MapPin, Settings, Shield,
  LayoutDashboard, Trash2, Save, ExternalLink, CalendarCheck,
  Star, BookOpen, CreditCard, Check,
} from 'lucide-react';
import { TourForm } from '@/components/admin/TourForm';
import { TourCard } from '@/components/admin/TourCard';
import { ImageUploadField } from '@/components/admin/ImageUploadField';
import { useTours } from '@/hooks/useTours';
import { useSiteSettings, SiteSettings } from '@/hooks/useSiteSettings';
import { TourPackage } from '@/types/tour';
import { apiFetch, getAdminToken, setAdminToken, clearAdminToken } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';
import SEO from '@/components/SEO';

interface Inquiry {
  id: number;
  name: string;
  email: string;
  phone?: string;
  message: string;
  tour_name?: string;
  status: string;
  created_at: string;
}

interface Booking {
  id: number;
  reference: string;
  tour_name: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  travel_date?: string;
  guests: number;
  booking_type: string;
  currency: string;
  amount: number;
  payment_method: string;
  payment_status: string;
  booking_status: string;
  notes?: string;
  created_at: string;
}

interface Review {
  id: number;
  tour_name?: string;
  customer_name: string;
  rating: number;
  comment: string;
  approved: boolean;
  created_at: string;
}

interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image?: string;
  category: string;
  published: boolean;
  created_at: string;
}

type AdminTab = 'overview' | 'bookings' | 'tours' | 'inquiries' | 'reviews' | 'blog' | 'content' | 'integrations' | 'security';

const STATUS_BADGE: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  confirmed: 'bg-blue-100 text-blue-800',
  completed: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
  paid: 'bg-green-100 text-green-800',
};

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => Boolean(getAdminToken()));
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');

  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);

  const { tours, addTour, updateTour, deleteTour } = useTours();
  const { settings, updateSettings } = useSiteSettings();
  const [draftSettings, setDraftSettings] = useState<SiteSettings>(settings);
  const [savingSettings, setSavingSettings] = useState(false);

  const [integrations, setIntegrations] = useState({
    paystackSecretKey: '',
    evolutionApiUrl: '',
    evolutionInstance: '',
    evolutionApiKey: '',
  });
  const [savingIntegrations, setSavingIntegrations] = useState(false);

  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingTour, setEditingTour] = useState<TourPackage | null>(null);

  const [newPost, setNewPost] = useState({ title: '', category: 'Travel Guide', excerpt: '', content: '', cover_image: '' });
  const [savingPost, setSavingPost] = useState(false);

  const [currentPinInput, setCurrentPinInput] = useState('');
  const [newPinInput, setNewPinInput] = useState('');
  const [changingPin, setChangingPin] = useState(false);

  const { toast } = useToast();

  useEffect(() => {
    setDraftSettings(settings);
  }, [settings]);

  const handleAuthError = (err: Error) => {
    if (err.message.toLowerCase().includes('token') || err.message.toLowerCase().includes('unauthorized')) {
      clearAdminToken();
      setIsAuthenticated(false);
    }
  };

  useEffect(() => {
    if (!isAuthenticated) return;
    apiFetch<Inquiry[]>('/api/inquiries').then(setInquiries).catch(handleAuthError);
    apiFetch<Booking[]>('/api/bookings').then(setBookings).catch(handleAuthError);
    apiFetch<Review[]>('/api/reviews?all=true').then(setReviews).catch(handleAuthError);
    apiFetch<Post[]>('/api/posts?all=true').then(setPosts).catch(handleAuthError);
    apiFetch<typeof integrations>('/api/integrations').then(setIntegrations).catch(handleAuthError);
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
        toast({ title: 'Tour updated', description: `${tour.name} saved.` });
      } else {
        await addTour(tour);
        setShowAddForm(false);
        toast({ title: 'Tour created', description: `${tour.name} added.` });
      }
      setEditingTour(null);
    } catch (err) {
      toast({ title: 'Save failed', description: err instanceof Error ? err.message : 'Error', variant: 'destructive' });
    }
  };

  const handleDeleteTour = async (id: string) => {
    try {
      await deleteTour(id);
      toast({ title: 'Tour deleted' });
    } catch (err) {
      toast({ title: 'Delete failed', description: err instanceof Error ? err.message : 'Error', variant: 'destructive' });
    }
  };

  const handleUpdateBooking = async (id: number, patch: Partial<Booking>) => {
    try {
      const updated = await apiFetch<Booking>(`/api/bookings/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(patch),
      });
      setBookings(prev => prev.map(b => (b.id === id ? updated : b)));
      toast({ title: 'Booking updated' });
    } catch {
      toast({ title: 'Update failed', variant: 'destructive' });
    }
  };

  const handleDeleteBooking = async (id: number) => {
    await apiFetch(`/api/bookings/${id}`, { method: 'DELETE' });
    setBookings(prev => prev.filter(b => b.id !== id));
    toast({ title: 'Booking deleted' });
  };

  const handleUpdateInquiryStatus = async (id: number, status: string) => {
    const updated = await apiFetch<Inquiry>(`/api/inquiries/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    setInquiries(prev => prev.map(i => (i.id === id ? updated : i)));
    toast({ title: 'Inquiry updated' });
  };

  const handleDeleteInquiry = async (id: number) => {
    await apiFetch(`/api/inquiries/${id}`, { method: 'DELETE' });
    setInquiries(prev => prev.filter(i => i.id !== id));
    toast({ title: 'Inquiry deleted' });
  };

  const handleToggleReview = async (id: number, approved: boolean) => {
    const updated = await apiFetch<Review>(`/api/reviews/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ approved }),
    });
    setReviews(prev => prev.map(r => (r.id === id ? updated : r)));
    toast({ title: approved ? 'Review approved & published' : 'Review hidden' });
  };

  const handleDeleteReview = async (id: number) => {
    await apiFetch(`/api/reviews/${id}`, { method: 'DELETE' });
    setReviews(prev => prev.filter(r => r.id !== id));
    toast({ title: 'Review deleted' });
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingPost(true);
    try {
      const created = await apiFetch<Post>('/api/posts', {
        method: 'POST',
        body: JSON.stringify({ ...newPost, published: true }),
      });
      setPosts(prev => [created, ...prev]);
      setNewPost({ title: '', category: 'Travel Guide', excerpt: '', content: '', cover_image: '' });
      toast({ title: 'Travel guide published!' });
    } catch {
      toast({ title: 'Failed to publish', variant: 'destructive' });
    } finally {
      setSavingPost(false);
    }
  };

  const handleDeletePost = async (id: number) => {
    await apiFetch(`/api/posts/${id}`, { method: 'DELETE' });
    setPosts(prev => prev.filter(p => p.id !== id));
    toast({ title: 'Article deleted' });
  };

  const handleSaveSettings = async () => {
    setSavingSettings(true);
    try {
      await updateSettings(draftSettings);
      toast({ title: 'Website updated!', description: 'All changes are now live.' });
    } catch (err) {
      toast({ title: 'Save failed', description: err instanceof Error ? err.message : 'Error', variant: 'destructive' });
    } finally {
      setSavingSettings(false);
    }
  };

  const handleSaveIntegrations = async () => {
    setSavingIntegrations(true);
    try {
      await updateSettings({ payments: draftSettings.payments });
      await apiFetch('/api/integrations', {
        method: 'PUT',
        body: JSON.stringify(integrations),
      });
      toast({ title: 'Payment & notification settings saved' });
    } catch {
      toast({ title: 'Save failed', variant: 'destructive' });
    } finally {
      setSavingIntegrations(false);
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
      toast({ title: 'PIN update failed', description: err instanceof Error ? err.message : 'Error', variant: 'destructive' });
    } finally {
      setChangingPin(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-muted flex items-center justify-center p-4">
        <SEO title="Admin Portal - Denel Travel" noIndex />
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

  return (
    <div className="min-h-screen bg-muted">
      <SEO title="Admin Portal - Denel Travel" noIndex />
      <header className="bg-card border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-bold text-lg text-foreground">Dennel Travel Admin</span>
            <Badge variant="secondary">Operations Portal</Badge>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" asChild>
              <a href="https://denneltravelandtour.com" target="_blank" rel="noreferrer">
                <ExternalLink className="h-4 w-4 mr-1" />
                Live Site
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
        <div className="flex flex-wrap gap-2 mb-8">
          <Button variant={activeTab === 'overview' ? 'default' : 'outline'} size="sm" onClick={() => setActiveTab('overview')}>
            <LayoutDashboard className="h-4 w-4 mr-1.5" /> Overview
          </Button>
          <Button variant={activeTab === 'bookings' ? 'default' : 'outline'} size="sm" onClick={() => setActiveTab('bookings')}>
            <CalendarCheck className="h-4 w-4 mr-1.5" /> Bookings ({bookings.length})
          </Button>
          <Button variant={activeTab === 'tours' ? 'default' : 'outline'} size="sm" onClick={() => setActiveTab('tours')}>
            <MapPin className="h-4 w-4 mr-1.5" /> Tours ({tours.length})
          </Button>
          <Button variant={activeTab === 'inquiries' ? 'default' : 'outline'} size="sm" onClick={() => setActiveTab('inquiries')}>
            <Mail className="h-4 w-4 mr-1.5" /> Inquiries ({inquiries.length})
          </Button>
          <Button variant={activeTab === 'reviews' ? 'default' : 'outline'} size="sm" onClick={() => setActiveTab('reviews')}>
            <Star className="h-4 w-4 mr-1.5" /> Reviews ({reviews.length})
          </Button>
          <Button variant={activeTab === 'blog' ? 'default' : 'outline'} size="sm" onClick={() => setActiveTab('blog')}>
            <BookOpen className="h-4 w-4 mr-1.5" /> Guides ({posts.length})
          </Button>
          <Button variant={activeTab === 'content' ? 'default' : 'outline'} size="sm" onClick={() => setActiveTab('content')}>
            <Settings className="h-4 w-4 mr-1.5" /> Site Content &amp; Currency
          </Button>
          <Button variant={activeTab === 'integrations' ? 'default' : 'outline'} size="sm" onClick={() => setActiveTab('integrations')}>
            <CreditCard className="h-4 w-4 mr-1.5" /> Payments &amp; WhatsApp
          </Button>
          <Button variant={activeTab === 'security' ? 'default' : 'outline'} size="sm" onClick={() => setActiveTab('security')}>
            <Shield className="h-4 w-4 mr-1.5" /> Security
          </Button>
        </div>

        {/* OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Tour Bookings</CardDescription>
                <CardTitle className="text-3xl">{bookings.length}</CardTitle>
              </CardHeader>
              <CardContent>
                <Button variant="link" className="px-0" onClick={() => setActiveTab('bookings')}>Manage Bookings →</Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Active Tour Packages</CardDescription>
                <CardTitle className="text-3xl">{tours.length}</CardTitle>
              </CardHeader>
              <CardContent>
                <Button variant="link" className="px-0" onClick={() => setActiveTab('tours')}>Manage Tours →</Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Pending Inquiries</CardDescription>
                <CardTitle className="text-3xl">{inquiries.filter(i => i.status === 'pending').length}</CardTitle>
              </CardHeader>
              <CardContent>
                <Button variant="link" className="px-0" onClick={() => setActiveTab('inquiries')}>Review Inquiries →</Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Pending Reviews</CardDescription>
                <CardTitle className="text-3xl">{reviews.filter(r => !r.approved).length}</CardTitle>
              </CardHeader>
              <CardContent>
                <Button variant="link" className="px-0" onClick={() => setActiveTab('reviews')}>Moderate Reviews →</Button>
              </CardContent>
            </Card>
          </div>
        )}

        {/* BOOKINGS */}
        {activeTab === 'bookings' && (
          <div className="grid gap-4">
            {bookings.length === 0 ? (
              <Card><CardContent className="p-8 text-center text-muted-foreground">No bookings yet.</CardContent></Card>
            ) : (
              bookings.map((b) => (
                <Card key={b.id}>
                  <CardHeader>
                    <CardTitle className="text-lg flex flex-wrap justify-between items-center gap-2">
                      <span>{b.tour_name} — <span className="font-mono text-sm text-primary">{b.reference}</span></span>
                      <div className="flex gap-2">
                        <Badge className={STATUS_BADGE[b.payment_status] || ''}>Pay: {b.payment_status}</Badge>
                        <Badge className={STATUS_BADGE[b.booking_status] || ''}>{b.booking_status}</Badge>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm">
                    <div className="grid sm:grid-cols-3 gap-2">
                      <p><strong>Guest:</strong> {b.customer_name}</p>
                      <p><strong>Email:</strong> {b.customer_email}</p>
                      <p><strong>Phone:</strong> {b.customer_phone}</p>
                      <p><strong>Guests:</strong> {b.guests} ({b.booking_type})</p>
                      <p><strong>Date:</strong> {b.travel_date || 'Flexible'}</p>
                      <p><strong>Total:</strong> {b.currency} {Number(b.amount).toLocaleString()}</p>
                    </div>
                    {b.notes && <p className="text-muted-foreground"><strong>Notes:</strong> {b.notes}</p>}
                    <div className="flex flex-wrap gap-3 pt-2 border-t items-center">
                      <Select value={b.booking_status} onValueChange={(val) => handleUpdateBooking(b.id, { booking_status: val })}>
                        <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="confirmed">Confirmed</SelectItem>
                          <SelectItem value="completed">Completed</SelectItem>
                          <SelectItem value="cancelled">Cancelled</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={b.payment_status} onValueChange={(val) => handleUpdateBooking(b.id, { payment_status: val })}>
                        <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pending">Unpaid</SelectItem>
                          <SelectItem value="paid">Paid</SelectItem>
                          <SelectItem value="failed">Failed</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button variant="destructive" size="sm" onClick={() => handleDeleteBooking(b.id)}>
                        <Trash2 className="h-4 w-4 mr-1" /> Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        )}

        {/* TOURS */}
        {activeTab === 'tours' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold">Tour Packages</h2>
                <p className="text-muted-foreground text-sm">Upload real photos, set pricing, and manage tours</p>
              </div>
              <Button onClick={() => { setShowAddForm(true); setIsEditing(null); setEditingTour(null); }} disabled={Boolean(showAddForm || isEditing)}>
                <Plus className="h-4 w-4 mr-2" /> Add New Tour
              </Button>
            </div>
            {(showAddForm || isEditing) && (
              <TourForm tour={editingTour} onSave={handleSaveTour} onCancel={() => { setIsEditing(null); setShowAddForm(false); setEditingTour(null); }} />
            )}
            <div className="grid gap-6">
              {tours.map((tour) => (
                <TourCard key={tour.id} tour={tour} onEdit={(t) => { setEditingTour(t); setIsEditing(t.id); setShowAddForm(false); }} onDelete={handleDeleteTour} disabled={Boolean(isEditing || showAddForm)} />
              ))}
            </div>
          </div>
        )}

        {/* INQUIRIES */}
        {activeTab === 'inquiries' && (
          <div className="grid gap-4">
            {inquiries.length === 0 ? (
              <Card><CardContent className="p-8 text-center text-muted-foreground">No inquiries yet.</CardContent></Card>
            ) : (
              inquiries.map((inq) => (
                <Card key={inq.id}>
                  <CardHeader>
                    <CardTitle className="text-lg flex flex-wrap justify-between items-center gap-2">
                      <span>{inq.name} ({inq.email})</span>
                      <Badge className={STATUS_BADGE[inq.status] || ''}>{inq.status}</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm">
                    {inq.phone && <p><strong>Phone:</strong> {inq.phone}</p>}
                    <p className="text-muted-foreground">{inq.message}</p>
                    <div className="flex gap-3 pt-2 border-t items-center">
                      <Select value={inq.status} onValueChange={(val) => handleUpdateInquiryStatus(inq.id, val)}>
                        <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="confirmed">Confirmed</SelectItem>
                          <SelectItem value="completed">Completed</SelectItem>
                          <SelectItem value="cancelled">Cancelled</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button variant="destructive" size="sm" onClick={() => handleDeleteInquiry(inq.id)}>
                        <Trash2 className="h-4 w-4 mr-1" /> Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        )}

        {/* REVIEWS */}
        {activeTab === 'reviews' && (
          <div className="grid gap-4">
            {reviews.map((r) => (
              <Card key={r.id}>
                <CardContent className="p-6 flex flex-wrap justify-between items-center gap-4">
                  <div className="space-y-1 max-w-2xl">
                    <div className="flex items-center gap-2">
                      <span className="font-bold">{r.customer_name}</span>
                      <Badge variant={r.approved ? 'default' : 'secondary'}>{r.approved ? 'Published' : 'Pending Approval'}</Badge>
                      {r.tour_name && <span className="text-xs text-muted-foreground">({r.tour_name})</span>}
                    </div>
                    <p className="text-sm text-muted-foreground">"{r.comment}" — {r.rating}/5 ★</p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant={r.approved ? 'outline' : 'default'} onClick={() => handleToggleReview(r.id, !r.approved)}>
                      <Check className="h-4 w-4 mr-1" /> {r.approved ? 'Hide' : 'Approve'}
                    </Button>
                    <Button size="sm" variant="destructive" onClick={() => handleDeleteReview(r.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* BLOG / TRAVEL GUIDES */}
        {activeTab === 'blog' && (
          <div className="space-y-6">
            <Card>
              <CardHeader><CardTitle>Publish New Travel Guide</CardTitle></CardHeader>
              <CardContent>
                <form onSubmit={handleCreatePost} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Article Title</Label>
                      <Input value={newPost.title} onChange={(e) => setNewPost({ ...newPost, title: e.target.value })} required />
                    </div>
                    <div>
                      <Label>Category</Label>
                      <Input value={newPost.category} onChange={(e) => setNewPost({ ...newPost, category: e.target.value })} required />
                    </div>
                  </div>
                  <ImageUploadField label="Cover Image" value={newPost.cover_image} onChange={(url) => setNewPost({ ...newPost, cover_image: url })} />
                  <div>
                    <Label>Short Excerpt</Label>
                    <Textarea rows={2} value={newPost.excerpt} onChange={(e) => setNewPost({ ...newPost, excerpt: e.target.value })} required />
                  </div>
                  <div>
                    <Label>Full Article Content</Label>
                    <Textarea rows={6} value={newPost.content} onChange={(e) => setNewPost({ ...newPost, content: e.target.value })} required />
                  </div>
                  <Button type="submit" disabled={savingPost}>{savingPost ? 'Publishing...' : 'Publish Guide'}</Button>
                </form>
              </CardContent>
            </Card>

            <div className="grid gap-4">
              {posts.map((p) => (
                <Card key={p.id}>
                  <CardContent className="p-5 flex justify-between items-center gap-4">
                    <div>
                      <h3 className="font-bold">{p.title}</h3>
                      <p className="text-xs text-muted-foreground">{p.category} • /blog/{p.slug}</p>
                    </div>
                    <Button size="sm" variant="destructive" onClick={() => handleDeletePost(p.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* SITE CONTENT & CURRENCY */}
        {activeTab === 'content' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold">Website Content, Images &amp; Currency</h2>
                <p className="text-muted-foreground text-sm">Upload real photos and update all site sections anytime</p>
              </div>
              <Button onClick={handleSaveSettings} disabled={savingSettings}>
                <Save className="h-4 w-4 mr-2" /> {savingSettings ? 'Saving...' : 'Save All Changes'}
              </Button>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Google Search Console Verification</CardTitle>
                <CardDescription>Paste your Google verification meta content token to verify ownership in Search Console</CardDescription>
              </CardHeader>
              <CardContent>
                <Label>google-site-verification Token</Label>
                <Input
                  placeholder="e.g. abc123xyz..."
                  value={draftSettings.seo?.googleSiteVerification || ''}
                  onChange={(e) => setDraftSettings({
                    ...draftSettings,
                    seo: { ...(draftSettings.seo || {}), googleSiteVerification: e.target.value.trim() },
                  })}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>Currency Exchange Rates (Base: 1 USD)</CardTitle></CardHeader>
              <CardContent className="grid grid-cols-3 gap-4">
                {(['GHS', 'EUR', 'GBP'] as const).map((code) => (
                  <div key={code}>
                    <Label>1 USD = {code}</Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={draftSettings.currencies?.rates?.[code] ?? 1}
                      onChange={(e) => setDraftSettings({
                        ...draftSettings,
                        currencies: {
                          base: 'USD',
                          rates: { ...(draftSettings.currencies?.rates || { USD: 1 }), [code]: Number(e.target.value) },
                        },
                      })}
                    />
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>Hero Banner</CardTitle></CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label>Headline</Label>
                  <Input value={draftSettings.hero.headline} onChange={(e) => setDraftSettings({ ...draftSettings, hero: { ...draftSettings.hero, headline: e.target.value } })} />
                </div>
                <div>
                  <Label>Highlighted Text</Label>
                  <Input value={draftSettings.hero.highlight} onChange={(e) => setDraftSettings({ ...draftSettings, hero: { ...draftSettings.hero, highlight: e.target.value } })} />
                </div>
                <div className="md:col-span-2">
                  <Label>Subtitle</Label>
                  <Textarea value={draftSettings.hero.subtitle} onChange={(e) => setDraftSettings({ ...draftSettings, hero: { ...draftSettings.hero, subtitle: e.target.value } })} />
                </div>
                <div>
                  <Label>Tagline</Label>
                  <Input value={draftSettings.hero.tagline} onChange={(e) => setDraftSettings({ ...draftSettings, hero: { ...draftSettings.hero, tagline: e.target.value } })} />
                </div>
                <ImageUploadField
                  label="Hero Background Photo"
                  value={draftSettings.hero.backgroundImage}
                  onChange={(url) => setDraftSettings({ ...draftSettings, hero: { ...draftSettings.hero, backgroundImage: url } })}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>About Section</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Title</Label>
                  <Input value={draftSettings.about.title} onChange={(e) => setDraftSettings({ ...draftSettings, about: { ...draftSettings.about, title: e.target.value } })} />
                </div>
                <div>
                  <Label>Paragraph 1</Label>
                  <Textarea value={draftSettings.about.paragraph1} onChange={(e) => setDraftSettings({ ...draftSettings, about: { ...draftSettings.about, paragraph1: e.target.value } })} />
                </div>
                <div>
                  <Label>Paragraph 2</Label>
                  <Textarea value={draftSettings.about.paragraph2} onChange={(e) => setDraftSettings({ ...draftSettings, about: { ...draftSettings.about, paragraph2: e.target.value } })} />
                </div>
                <ImageUploadField
                  label="About Section Photo"
                  value={draftSettings.about.image}
                  onChange={(url) => setDraftSettings({ ...draftSettings, about: { ...draftSettings.about, image: url } })}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>Contact &amp; WhatsApp</CardTitle></CardHeader>
              <CardContent className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label>Email</Label>
                  <Input value={draftSettings.contact.email} onChange={(e) => setDraftSettings({ ...draftSettings, contact: { ...draftSettings.contact, email: e.target.value } })} />
                </div>
                <div>
                  <Label>Primary WhatsApp (digits only)</Label>
                  <Input value={draftSettings.contact.whatsappPrimary} onChange={(e) => setDraftSettings({ ...draftSettings, contact: { ...draftSettings.contact, whatsappPrimary: e.target.value } })} />
                </div>
                <div>
                  <Label>Phones (comma-separated)</Label>
                  <Input value={draftSettings.contact.phones.join(', ')} onChange={(e) => setDraftSettings({ ...draftSettings, contact: { ...draftSettings.contact, phones: e.target.value.split(',').map(s => s.trim()).filter(Boolean) } })} />
                </div>
                <div>
                  <Label>Office Lines (comma-separated)</Label>
                  <Input value={draftSettings.contact.officeLines.join(', ')} onChange={(e) => setDraftSettings({ ...draftSettings, contact: { ...draftSettings.contact, officeLines: e.target.value.split(',').map(s => s.trim()).filter(Boolean) } })} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>Team Members</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                {draftSettings.team.map((member, idx) => (
                  <div key={idx} className="p-4 border rounded-lg grid gap-3 md:grid-cols-2">
                    <div>
                      <Label>Name</Label>
                      <Input value={member.name} onChange={(e) => {
                        const next = [...draftSettings.team];
                        next[idx] = { ...member, name: e.target.value };
                        setDraftSettings({ ...draftSettings, team: next });
                      }} />
                    </div>
                    <div>
                      <Label>Role</Label>
                      <Input value={member.role} onChange={(e) => {
                        const next = [...draftSettings.team];
                        next[idx] = { ...member, role: e.target.value };
                        setDraftSettings({ ...draftSettings, team: next });
                      }} />
                    </div>
                    <div className="md:col-span-2">
                      <ImageUploadField label="Member Photo" value={member.image} onChange={(url) => {
                        const next = [...draftSettings.team];
                        next[idx] = { ...member, image: url };
                        setDraftSettings({ ...draftSettings, team: next });
                      }} />
                    </div>
                    <div className="md:col-span-2">
                      <Label>Bio</Label>
                      <Textarea value={member.description} onChange={(e) => {
                        const next = [...draftSettings.team];
                        next[idx] = { ...member, description: e.target.value };
                        setDraftSettings({ ...draftSettings, team: next });
                      }} />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}

        {/* PAYMENTS & WHATSAPP AUTOMATION */}
        {activeTab === 'integrations' && (
          <div className="space-y-6 max-w-2xl">
            <Card>
              <CardHeader>
                <CardTitle>Paystack Online Payments (MoMo &amp; Cards)</CardTitle>
                <CardDescription>Enable instant online checkout on tour pages</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>Enable Paystack Checkout</Label>
                  <Switch
                    checked={Boolean(draftSettings.payments?.paystackEnabled)}
                    onCheckedChange={(val) => setDraftSettings({
                      ...draftSettings,
                      payments: { paystackPublicKey: draftSettings.payments?.paystackPublicKey || '', paystackEnabled: val },
                    })}
                  />
                </div>
                <div>
                  <Label>Paystack Public Key (pk_live_... or pk_test_...)</Label>
                  <Input
                    value={draftSettings.payments?.paystackPublicKey || ''}
                    onChange={(e) => setDraftSettings({
                      ...draftSettings,
                      payments: { paystackEnabled: Boolean(draftSettings.payments?.paystackEnabled), paystackPublicKey: e.target.value },
                    })}
                  />
                </div>
                <div>
                  <Label>Paystack Secret Key (sk_live_... or sk_test_...)</Label>
                  <Input
                    type="password"
                    value={integrations.paystackSecretKey}
                    onChange={(e) => setIntegrations({ ...integrations, paystackSecretKey: e.target.value })}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Automated WhatsApp Notifications (Evolution API)</CardTitle>
                <CardDescription>Automatically message guests when bookings are created or confirmed</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Evolution API URL</Label>
                  <Input placeholder="http://evolution_api:8080" value={integrations.evolutionApiUrl} onChange={(e) => setIntegrations({ ...integrations, evolutionApiUrl: e.target.value })} />
                </div>
                <div>
                  <Label>Instance Name</Label>
                  <Input value={integrations.evolutionInstance} onChange={(e) => setIntegrations({ ...integrations, evolutionInstance: e.target.value })} />
                </div>
                <div>
                  <Label>Evolution API Key</Label>
                  <Input type="password" value={integrations.evolutionApiKey} onChange={(e) => setIntegrations({ ...integrations, evolutionApiKey: e.target.value })} />
                </div>
              </CardContent>
            </Card>

            <Button onClick={handleSaveIntegrations} disabled={savingIntegrations}>
              <Save className="h-4 w-4 mr-2" /> {savingIntegrations ? 'Saving...' : 'Save Payment & Notification Settings'}
            </Button>
          </div>
        )}

        {/* SECURITY */}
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
                  <Input type="password" value={currentPinInput} onChange={(e) => setCurrentPinInput(e.target.value)} required />
                </div>
                <div>
                  <Label>New PIN (min 4 characters)</Label>
                  <Input type="password" minLength={4} value={newPinInput} onChange={(e) => setNewPinInput(e.target.value)} required />
                </div>
                <Button type="submit" disabled={changingPin}>{changingPin ? 'Updating...' : 'Update PIN'}</Button>
              </form>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Admin;
