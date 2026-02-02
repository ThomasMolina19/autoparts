import { BrandValuation } from '@/types/inventory';

interface BrandDistributionProps {
  valuations: BrandValuation[];
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function BrandDistribution({ valuations }: BrandDistributionProps) {
  if (valuations.length === 0) {
    return (
      <div className="card-industrial rounded-xl p-6">
        <h3 className="text-lg font-semibold mb-4">Value by Brand</h3>
        <p className="text-muted-foreground text-sm">No inventory data available</p>
      </div>
    );
  }

  return (
    <div className="card-industrial rounded-xl p-6 animate-fade-in">
      <h3 className="text-lg font-semibold mb-6">Value Distribution by Brand</h3>
      
      {/* Combined progress bar */}
      <div className="h-4 rounded-full overflow-hidden flex mb-6 bg-secondary">
        {valuations.map((item, index) => (
          <div
            key={item.brand}
            className="h-full transition-all duration-500 ease-out"
            style={{
              width: `${item.percentage}%`,
              backgroundColor: item.color,
              animationDelay: `${index * 100}ms`,
            }}
          />
        ))}
      </div>

      {/* Legend with values */}
      <div className="space-y-3">
        {valuations.map((item, index) => (
          <div
            key={item.brand}
            className="flex items-center justify-between animate-slide-in"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="font-medium">{item.brand}</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-muted-foreground text-sm">
                {item.percentage.toFixed(1)}%
              </span>
              <span className="font-mono font-semibold text-sm">
                {formatCurrency(item.totalValue)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
