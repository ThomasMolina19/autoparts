export interface Part {
  id: string;
  code: string;
  name: string;
  brand: string;
  model: string;
  quantity: number;
  unitPrice: number;
  condition: 'new' | 'used';
  dateAdded: string;
}

export interface BrandValuation {
  brand: string;
  totalValue: number;
  percentage: number;
  color: string;
}
