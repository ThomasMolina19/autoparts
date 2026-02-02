import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus, ExternalLink } from 'lucide-react';
import { Part } from '@/types/inventory';

interface AddPartModalProps {
  onAddPart: (part: Omit<Part, 'id'>) => void;
}

export function AddPartModal({ onAddPart }: AddPartModalProps) {
  const [open, setOpen] = useState(false);
  const [condition, setCondition] = useState<'new' | 'used'>('new');
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    brand: '',
    model: '',
    quantity: '',
    unitPrice: '',
    dateAdded: new Date().toISOString().split('T')[0],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    onAddPart({
      code: formData.code,
      name: formData.name,
      brand: formData.brand,
      model: formData.model,
      quantity: parseInt(formData.quantity) || 0,
      unitPrice: parseFloat(formData.unitPrice) || 0,
      condition,
      dateAdded: formData.dateAdded,
    });

    // Reset form
    setFormData({
      code: '',
      name: '',
      brand: '',
      model: '',
      quantity: '',
      unitPrice: '',
      dateAdded: new Date().toISOString().split('T')[0],
    });
    setCondition('new');
    setOpen(false);
  };

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="btn-primary-glow gap-2 font-semibold">
          <Plus className="w-5 h-5" />
          Add Part
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-card border-border sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">Add New Part</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-5 mt-4">
          {/* Code/SKU */}
          <div className="space-y-2">
            <Label htmlFor="code" className="text-sm font-medium">Code / SKU</Label>
            <Input
              id="code"
              placeholder="e.g., TOY-ENG-001"
              value={formData.code}
              onChange={(e) => updateField('code', e.target.value)}
              className="input-industrial"
              required
            />
          </div>

          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm font-medium">Part Name</Label>
            <Input
              id="name"
              placeholder="e.g., Engine Block"
              value={formData.name}
              onChange={(e) => updateField('name', e.target.value)}
              className="input-industrial"
              required
            />
          </div>

          {/* Brand and Model */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="brand" className="text-sm font-medium">Brand</Label>
              <Input
                id="brand"
                placeholder="e.g., Toyota"
                value={formData.brand}
                onChange={(e) => updateField('brand', e.target.value)}
                className="input-industrial"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="model" className="text-sm font-medium">Model</Label>
              <Input
                id="model"
                placeholder="e.g., Corolla 2020"
                value={formData.model}
                onChange={(e) => updateField('model', e.target.value)}
                className="input-industrial"
                required
              />
            </div>
          </div>

          {/* Condition Toggle */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Condition</Label>
            <div className="flex rounded-lg overflow-hidden border border-border">
              <button
                type="button"
                onClick={() => setCondition('new')}
                className={`flex-1 py-2.5 px-4 text-sm font-semibold transition-all duration-200 ${
                  condition === 'new'
                    ? 'bg-success text-success-foreground'
                    : 'bg-secondary text-muted-foreground hover:text-foreground'
                }`}
              >
                New
              </button>
              <button
                type="button"
                onClick={() => setCondition('used')}
                className={`flex-1 py-2.5 px-4 text-sm font-semibold transition-all duration-200 ${
                  condition === 'used'
                    ? 'bg-warning text-warning-foreground'
                    : 'bg-secondary text-muted-foreground hover:text-foreground'
                }`}
              >
                Used
              </button>
            </div>
          </div>

          {/* Quantity and Unit Price */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="quantity" className="text-sm font-medium">Quantity</Label>
              <Input
                id="quantity"
                type="number"
                min="1"
                placeholder="0"
                value={formData.quantity}
                onChange={(e) => updateField('quantity', e.target.value)}
                className="input-industrial"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="unitPrice" className="text-sm font-medium">Unit Price ($)</Label>
              <Input
                id="unitPrice"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={formData.unitPrice}
                onChange={(e) => updateField('unitPrice', e.target.value)}
                className="input-industrial"
                required
              />
            </div>
          </div>

          {/* Price Reference Link */}
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Need to check market price?</span>
            <a
              href="https://www.imotriz.com/home"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-primary hover:text-primary/80 font-medium transition-colors"
            >
              iMotriz Reference
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Date */}
          <div className="space-y-2">
            <Label htmlFor="dateAdded" className="text-sm font-medium">Date Added</Label>
            <Input
              id="dateAdded"
              type="date"
              value={formData.dateAdded}
              onChange={(e) => updateField('dateAdded', e.target.value)}
              className="input-industrial"
              required
            />
          </div>

          {/* Submit */}
          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" className="btn-primary-glow">
              Add to Inventory
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
