
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Save, X } from 'lucide-react';
import { TourPackage } from '@/types/tour';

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
    image: tour?.image || ''
  });

  const handleInputChange = (field: keyof TourPackage, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleArrayInput = (field: 'regions' | 'inclusions', value: string) => {
    const items = value.split(',').map(item => item.trim()).filter(item => item);
    handleInputChange(field, items);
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
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <Label htmlFor="image">Image URL</Label>
          <Input
            id="image"
            value={formData.image || ''}
            onChange={(e) => handleInputChange('image', e.target.value)}
            placeholder="https://images.unsplash.com/..."
          />
        </div>

        <div>
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={formData.description || ''}
            onChange={(e) => handleInputChange('description', e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
          <Label htmlFor="regions">Regions & Sites (comma-separated)</Label>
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
