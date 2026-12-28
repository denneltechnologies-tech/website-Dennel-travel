import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Save, X, Trash2 } from 'lucide-react';
import { TourPackage } from '@/types/tour';
import { ImageUploadField } from '@/components/admin/ImageUploadField';

interface TourFormProps {
  tour?: TourPackage | null;
  onSave: (tour: TourPackage) => void;
  onCancel: () => void;
}

export const TourForm = ({ tour, onSave, onCancel }: TourFormProps) => {
  const [formData, setFormData] = useState<Partial<TourPackage>>({
    name: tour?.name || '',
    regions: tour?.regions || [],
    duration: tour?.duration || '',
    soloPrice: tour?.soloPrice || 0,
    groupPrice: tour?.groupPrice || 0,
    inclusions: tour?.inclusions || [],
    description: tour?.description || '',
    category: tour?.category || 'heritage',
    image: tour?.image || '',
    gallery: tour?.gallery || [],
    date: tour?.date || '',
    highlights: tour?.highlights || [],
  });
  const [newGalleryUrl, setNewGalleryUrl] = useState('');

  const handleInputChange = (field: keyof TourPackage, value: unknown) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleArrayInput = (field: 'regions' | 'inclusions' | 'highlights', value: string) => {
    const items = value.split(',').map(item => item.trim()).filter(Boolean);
    handleInputChange(field, items);
  };

  const handleAddGalleryImage = (url: string) => {
    if (!url) return;
    const current = formData.gallery || [];
    handleInputChange('gallery', [...current, url]);
    setNewGalleryUrl('');
  };

  const handleRemoveGalleryImage = (idx: number) => {
    const current = formData.gallery || [];
    handleInputChange('gallery', current.filter((_, i) => i !== idx));
  };

  const handleSave = () => {
    const tourToSave: TourPackage = {
      ...formData,
      id: tour?.id || Date.now().toString(),
    } as TourPackage;
    onSave(tourToSave);
  };

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>{tour ? 'Edit Tour Package' : 'Add New Tour Package'}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="name">Package Name</Label>
            <Input
              id="name"
              value={formData.name || ''}
              onChange={(e) => handleInputChange('name', e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="category">Category</Label>
            <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="heritage">Heritage</SelectItem>
                <SelectItem value="nature">Nature</SelectItem>
                <SelectItem value="safari">Safari</SelectItem>
                <SelectItem value="culture">Culture</SelectItem>
                <SelectItem value="calendar">Calendar Event</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <ImageUploadField
          label="Cover Image (Upload real photo or paste URL)"
          value={formData.image || ''}
          onChange={(url) => handleInputChange('image', url)}
        />

        <div className="space-y-2 border p-3 rounded-lg">
          <ImageUploadField
            label="Add Gallery Photo (Optional)"
            value={newGalleryUrl}
            onChange={(url) => handleAddGalleryImage(url)}
            placeholder="Upload a photo to add to gallery"
          />
          {formData.gallery && formData.gallery.length > 0 && (
            <div className="flex flex-wrap gap-3 pt-2">
              {formData.gallery.map((img, i) => (
                <div key={i} className="relative group">
                  <img src={img} alt="" className="h-16 w-24 object-cover rounded border" />
                  <button
                    type="button"
                    onClick={() => handleRemoveGalleryImage(i)}
                    className="absolute -top-2 -right-2 bg-destructive text-white rounded-full p-1 shadow"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={formData.description || ''}
            onChange={(e) => handleInputChange('description', e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <Label htmlFor="duration">Duration</Label>
            <Input
              id="duration"
              value={formData.duration || ''}
              onChange={(e) => handleInputChange('duration', e.target.value)}
              placeholder="e.g., 1 day, 2 days / 1 night"
            />
          </div>
          <div>
            <Label htmlFor="date">Event Date (Optional)</Label>
            <Input
              id="date"
              value={formData.date || ''}
              onChange={(e) => handleInputChange('date', e.target.value)}
              placeholder="e.g., December 26 - 30"
            />
          </div>
          <div>
            <Label htmlFor="soloPrice">Solo Price (USD)</Label>
            <Input
              id="soloPrice"
              type="number"
              value={formData.soloPrice || ''}
              onChange={(e) => handleInputChange('soloPrice', Number(e.target.value))}
            />
          </div>
          <div>
            <Label htmlFor="groupPrice">Group Price (USD)</Label>
            <Input
              id="groupPrice"
              type="number"
              value={formData.groupPrice || ''}
              onChange={(e) => handleInputChange('groupPrice', Number(e.target.value))}
            />
          </div>
        </div>

        <div>
          <Label htmlFor="regions">Regions &amp; Sites (comma-separated)</Label>
          <Textarea
            id="regions"
            value={formData.regions?.join(', ') || ''}
            onChange={(e) => handleArrayInput('regions', e.target.value)}
            placeholder="e.g., Cape Coast Castle, Elmina Castle, Kakum National Park"
          />
        </div>

        <div>
          <Label htmlFor="inclusions">Inclusions (comma-separated)</Label>
          <Textarea
            id="inclusions"
            value={formData.inclusions?.join(', ') || ''}
            onChange={(e) => handleArrayInput('inclusions', e.target.value)}
            placeholder="e.g., AC vehicle, guide, entry fees, meals"
          />
        </div>

        <div>
          <Label htmlFor="highlights">Highlights (comma-separated)</Label>
          <Textarea
            id="highlights"
            value={formData.highlights?.join(', ') || ''}
            onChange={(e) => handleArrayInput('highlights', e.target.value)}
            placeholder="e.g., Canopy Walkway, Oceanfront Lunch, UNESCO Heritage Site"
          />
        </div>

        <div className="flex space-x-2">
          <Button onClick={handleSave} className="flex items-center space-x-2">
            <Save className="h-4 w-4" />
            <span>{tour ? 'Update' : 'Save'}</span>
          </Button>
          <Button variant="outline" onClick={onCancel} className="flex items-center space-x-2">
            <X className="h-4 w-4" />
            <span>Cancel</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
