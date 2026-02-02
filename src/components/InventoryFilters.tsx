import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface InventoryFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  conditionFilter: 'all' | 'new' | 'used';
  onConditionChange: (value: 'all' | 'new' | 'used') => void;
  brandFilter: string;
  onBrandChange: (value: string) => void;
  brands: string[];
}

export function InventoryFilters({
  searchQuery,
  onSearchChange,
  conditionFilter,
  onConditionChange,
  brandFilter,
  onBrandChange,
  brands,
}: InventoryFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4">
      {/* Search */}
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search by code, name, brand, or model..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 input-industrial"
        />
      </div>

      {/* Condition Filter */}
      <Select value={conditionFilter} onValueChange={(v) => onConditionChange(v as 'all' | 'new' | 'used')}>
        <SelectTrigger className="w-full sm:w-40 input-industrial">
          <SelectValue placeholder="Condition" />
        </SelectTrigger>
        <SelectContent className="bg-card border-border">
          <SelectItem value="all">All Conditions</SelectItem>
          <SelectItem value="new">New Only</SelectItem>
          <SelectItem value="used">Used Only</SelectItem>
        </SelectContent>
      </Select>

      {/* Brand Filter */}
      <Select value={brandFilter} onValueChange={onBrandChange}>
        <SelectTrigger className="w-full sm:w-40 input-industrial">
          <SelectValue placeholder="Brand" />
        </SelectTrigger>
        <SelectContent className="bg-card border-border">
          <SelectItem value="all">All Brands</SelectItem>
          {brands.map((brand) => (
            <SelectItem key={brand} value={brand}>
              {brand}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
