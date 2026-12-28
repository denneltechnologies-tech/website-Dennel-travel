
import { Button } from '@/components/ui/button';

interface Filter {
  id: string;
  label: string;
}

interface TourFiltersProps {
  filters: Filter[];
  selectedFilter: string;
  onFilterChange: (filterId: string) => void;
}

export const TourFilters = ({ filters, selectedFilter, onFilterChange }: TourFiltersProps) => {
  return (
    <div className="flex flex-wrap justify-center gap-2 mb-8">
      {filters.map((filter) => (
        <Button
          key={filter.id}
          variant={selectedFilter === filter.id ? "default" : "outline"}
          size="sm"
          onClick={() => onFilterChange(filter.id)}
          className="mb-2"
        >
          {filter.label}
        </Button>
      ))}
    </div>
  );
};
