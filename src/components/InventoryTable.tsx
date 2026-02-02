import { Part } from '@/types/inventory';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';

interface InventoryTableProps {
  parts: Part[];
  onDeletePart: (id: string) => void;
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function InventoryTable({ parts, onDeletePart }: InventoryTableProps) {
  if (parts.length === 0) {
    return (
      <div className="card-industrial rounded-xl p-12 text-center">
        <p className="text-muted-foreground">No parts found matching your criteria</p>
      </div>
    );
  }

  return (
    <div className="card-industrial rounded-xl overflow-hidden animate-fade-in">
      <Table>
        <TableHeader>
          <TableRow className="border-border hover:bg-transparent">
            <TableHead className="text-muted-foreground font-semibold">Code</TableHead>
            <TableHead className="text-muted-foreground font-semibold">Part Name</TableHead>
            <TableHead className="text-muted-foreground font-semibold">Brand</TableHead>
            <TableHead className="text-muted-foreground font-semibold">Model</TableHead>
            <TableHead className="text-muted-foreground font-semibold text-center">Qty</TableHead>
            <TableHead className="text-muted-foreground font-semibold">Condition</TableHead>
            <TableHead className="text-muted-foreground font-semibold text-right">Unit Price</TableHead>
            <TableHead className="text-muted-foreground font-semibold text-right">Total Value</TableHead>
            <TableHead className="text-muted-foreground font-semibold">Date</TableHead>
            <TableHead className="text-muted-foreground font-semibold w-12"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {parts.map((part, index) => (
            <TableRow
              key={part.id}
              className="border-border hover:bg-secondary/50 transition-colors animate-slide-in"
              style={{ animationDelay: `${index * 30}ms` }}
            >
              <TableCell className="font-mono text-sm text-primary font-medium">
                {part.code}
              </TableCell>
              <TableCell className="font-medium">{part.name}</TableCell>
              <TableCell>{part.brand}</TableCell>
              <TableCell className="text-muted-foreground">{part.model}</TableCell>
              <TableCell className="text-center font-semibold">{part.quantity}</TableCell>
              <TableCell>
                <Badge
                  variant="outline"
                  className={
                    part.condition === 'new'
                      ? 'border-success text-success bg-success/10'
                      : 'border-warning text-warning bg-warning/10'
                  }
                >
                  {part.condition === 'new' ? 'New' : 'Used'}
                </Badge>
              </TableCell>
              <TableCell className="text-right font-mono">
                {formatCurrency(part.unitPrice)}
              </TableCell>
              <TableCell className="text-right font-mono font-semibold">
                {formatCurrency(part.quantity * part.unitPrice)}
              </TableCell>
              <TableCell className="text-muted-foreground text-sm">
                {formatDate(part.dateAdded)}
              </TableCell>
              <TableCell>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                  onClick={() => onDeletePart(part.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
