import { useState, useCallback, useMemo } from 'react';
import { Part, BrandValuation } from '@/types/inventory';

const BRAND_COLORS: Record<string, string> = {
  Toyota: 'hsl(0, 70%, 50%)',
  Mazda: 'hsl(210, 70%, 50%)',
  Honda: 'hsl(32, 95%, 50%)',
  Nissan: 'hsl(280, 70%, 50%)',
  Ford: 'hsl(220, 70%, 50%)',
  Chevrolet: 'hsl(45, 80%, 50%)',
  Volkswagen: 'hsl(200, 70%, 50%)',
  BMW: 'hsl(220, 60%, 45%)',
  Mercedes: 'hsl(0, 0%, 50%)',
  Hyundai: 'hsl(200, 80%, 45%)',
  Other: 'hsl(160, 50%, 45%)',
};

const getColorForBrand = (brand: string): string => {
  return BRAND_COLORS[brand] || BRAND_COLORS.Other;
};

// Sample data for demonstration
const initialParts: Part[] = [
  { id: '1', code: 'TOY-ENG-001', name: 'Engine Block', brand: 'Toyota', model: 'Corolla 2020', quantity: 3, unitPrice: 1500, condition: 'used', dateAdded: '2024-01-15' },
  { id: '2', code: 'MAZ-BRK-042', name: 'Brake Pad Set', brand: 'Mazda', model: 'CX-5 2019', quantity: 12, unitPrice: 85, condition: 'new', dateAdded: '2024-01-18' },
  { id: '3', code: 'HON-TRN-015', name: 'Transmission Assembly', brand: 'Honda', model: 'Civic 2021', quantity: 2, unitPrice: 2200, condition: 'used', dateAdded: '2024-01-20' },
  { id: '4', code: 'TOY-ALT-008', name: 'Alternator', brand: 'Toyota', model: 'Camry 2018', quantity: 5, unitPrice: 320, condition: 'new', dateAdded: '2024-01-22' },
  { id: '5', code: 'NIS-RAD-022', name: 'Radiator', brand: 'Nissan', model: 'Sentra 2020', quantity: 4, unitPrice: 180, condition: 'new', dateAdded: '2024-01-25' },
  { id: '6', code: 'MAZ-SUS-011', name: 'Shock Absorber', brand: 'Mazda', model: 'Mazda3 2022', quantity: 8, unitPrice: 145, condition: 'new', dateAdded: '2024-02-01' },
];

export function useInventory() {
  const [parts, setParts] = useState<Part[]>(initialParts);
  const [searchQuery, setSearchQuery] = useState('');
  const [conditionFilter, setConditionFilter] = useState<'all' | 'new' | 'used'>('all');
  const [brandFilter, setBrandFilter] = useState<string>('all');

  const addPart = useCallback((part: Omit<Part, 'id'>) => {
    const newPart: Part = {
      ...part,
      id: crypto.randomUUID(),
    };
    setParts(prev => [newPart, ...prev]);
  }, []);

  const deletePart = useCallback((id: string) => {
    setParts(prev => prev.filter(part => part.id !== id));
  }, []);

  const totalStockValue = useMemo(() => {
    return parts.reduce((acc, part) => acc + (part.quantity * part.unitPrice), 0);
  }, [parts]);

  const totalParts = useMemo(() => {
    return parts.reduce((acc, part) => acc + part.quantity, 0);
  }, [parts]);

  const brandValuations = useMemo((): BrandValuation[] => {
    const valuationMap = new Map<string, number>();
    
    parts.forEach(part => {
      const value = part.quantity * part.unitPrice;
      valuationMap.set(part.brand, (valuationMap.get(part.brand) || 0) + value);
    });

    const valuations: BrandValuation[] = [];
    valuationMap.forEach((totalValue, brand) => {
      valuations.push({
        brand,
        totalValue,
        percentage: totalStockValue > 0 ? (totalValue / totalStockValue) * 100 : 0,
        color: getColorForBrand(brand),
      });
    });

    return valuations.sort((a, b) => b.totalValue - a.totalValue);
  }, [parts, totalStockValue]);

  const uniqueBrands = useMemo(() => {
    return [...new Set(parts.map(p => p.brand))].sort();
  }, [parts]);

  const filteredParts = useMemo(() => {
    return parts.filter(part => {
      const matchesSearch = searchQuery === '' || 
        part.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        part.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        part.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        part.model.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCondition = conditionFilter === 'all' || part.condition === conditionFilter;
      const matchesBrand = brandFilter === 'all' || part.brand === brandFilter;
      
      return matchesSearch && matchesCondition && matchesBrand;
    });
  }, [parts, searchQuery, conditionFilter, brandFilter]);

  return {
    parts: filteredParts,
    allParts: parts,
    addPart,
    deletePart,
    totalStockValue,
    totalParts,
    brandValuations,
    uniqueBrands,
    searchQuery,
    setSearchQuery,
    conditionFilter,
    setConditionFilter,
    brandFilter,
    setBrandFilter,
  };
}
