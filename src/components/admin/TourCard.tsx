
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Edit, Trash2 } from 'lucide-react';
import { TourPackage } from '@/types/tour';

interface TourCardProps {
  tour: TourPackage;
  onEdit: (tour: TourPackage) => void;
  onDelete: (id: string) => void;
  disabled?: boolean;
}

export const TourCard = ({ tour, onEdit, onDelete, disabled }: TourCardProps) => {
  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this tour package?')) {
      onDelete(tour.id);
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <CardTitle className="flex items-center space-x-2">
              <span>{tour.name}</span>
              <Badge variant="secondary" className="capitalize">
                {tour.category}
              </Badge>
            </CardTitle>
            <p className="text-gray-600 mt-1">{tour.description}</p>
          </div>
          <div className="flex space-x-2 ml-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onEdit(tour)}
              disabled={disabled}
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleDelete}
              disabled={disabled}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <h4 className="font-semibold text-sm mb-2">Duration</h4>
            <p className="text-sm text-gray-600">{tour.duration}</p>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-2">Solo Price</h4>
            <p className="text-sm text-gray-600">${tour.soloPrice}</p>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-2">Group Price</h4>
            <p className="text-sm text-gray-600">${tour.groupPrice}</p>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-2">Sites Count</h4>
            <p className="text-sm text-gray-600">{tour.regions.length} locations</p>
          </div>
        </div>
        
        <div className="mt-4">
          <h4 className="font-semibold text-sm mb-2">Regions & Sites</h4>
          <div className="flex flex-wrap gap-1">
            {tour.regions.map((region, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {region}
              </Badge>
            ))}
          </div>
        </div>
        
        <div className="mt-4">
          <h4 className="font-semibold text-sm mb-2">Inclusions</h4>
          <div className="flex flex-wrap gap-1">
            {tour.inclusions.map((inclusion, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {inclusion}
              </Badge>
            ))}
          </div>
        </div>

        {tour.image && (
          <div className="mt-4">
            <h4 className="font-semibold text-sm mb-2">Current Image</h4>
            <img 
              src={tour.image} 
              alt={tour.name}
              className="w-32 h-24 object-cover rounded"
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
};
