import { DollarSign, Package, Boxes, TrendingUp } from 'lucide-react';
import { useInventory } from '@/hooks/useInventory';
import { KPICard } from '@/components/KPICard';
import { BrandDistribution } from '@/components/BrandDistribution';
import { AddPartModal } from '@/components/AddPartModal';
import { InventoryTable } from '@/components/InventoryTable';
import { InventoryFilters } from '@/components/InventoryFilters';

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

const Index = () => {
  const {
    parts,
    allParts,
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
  } = useInventory();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
              <Boxes className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold">AutoParts Inventory</h1>
              <p className="text-sm text-muted-foreground">Manage your stock efficiently</p>
            </div>
          </div>
          <AddPartModal onAddPart={addPart} />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* KPI Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard
            title="Total Stock Value"
            value={formatCurrency(totalStockValue)}
            icon={DollarSign}
            subtitle="Combined inventory worth"
          />
          <KPICard
            title="Total Parts"
            value={totalParts.toLocaleString()}
            icon={Package}
            subtitle={`${allParts.length} unique items`}
          />
          <KPICard
            title="Brands Tracked"
            value={uniqueBrands.length.toString()}
            icon={TrendingUp}
            subtitle="Different manufacturers"
          />
          <KPICard
            title="Avg. Part Value"
            value={totalParts > 0 ? formatCurrency(totalStockValue / totalParts) : '$0'}
            icon={DollarSign}
            subtitle="Per unit average"
          />
        </section>

        {/* Brand Distribution */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <BrandDistribution valuations={brandValuations} />
          
          {/* Quick Stats Card */}
          <div className="card-industrial rounded-xl p-6 animate-fade-in">
            <h3 className="text-lg font-semibold mb-6">Inventory Breakdown</h3>
            <div className="space-y-6">
              {/* New vs Used */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">New Parts</span>
                  <span className="font-semibold text-success">
                    {allParts.filter(p => p.condition === 'new').length} items
                  </span>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <div
                    className="h-full bg-success transition-all duration-500"
                    style={{
                      width: `${(allParts.filter(p => p.condition === 'new').length / Math.max(allParts.length, 1)) * 100}%`,
                    }}
                  />
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Used Parts</span>
                  <span className="font-semibold text-warning">
                    {allParts.filter(p => p.condition === 'used').length} items
                  </span>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <div
                    className="h-full bg-warning transition-all duration-500"
                    style={{
                      width: `${(allParts.filter(p => p.condition === 'used').length / Math.max(allParts.length, 1)) * 100}%`,
                    }}
                  />
                </div>
              </div>

              {/* Top Value Brand */}
              {brandValuations.length > 0 && (
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-1">Top Value Brand</p>
                  <p className="text-2xl font-bold text-gradient-accent">
                    {brandValuations[0].brand}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {formatCurrency(brandValuations[0].totalValue)} ({brandValuations[0].percentage.toFixed(1)}% of stock)
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Inventory Table Section */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-xl font-semibold">Inventory List</h2>
          </div>
          
          <InventoryFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            conditionFilter={conditionFilter}
            onConditionChange={setConditionFilter}
            brandFilter={brandFilter}
            onBrandChange={setBrandFilter}
            brands={uniqueBrands}
          />

          <InventoryTable parts={parts} onDeletePart={deletePart} />
          
          {/* Results count */}
          <p className="text-sm text-muted-foreground">
            Showing {parts.length} of {allParts.length} parts
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-16 py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>AutoParts Inventory System • Manage your stock with precision</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
