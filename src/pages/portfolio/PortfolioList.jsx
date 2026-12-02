import PortfolioGrid from '@/components/ui/PortfolioGrid';
import { portfolioItems } from '@/data/portfolio';

function PortfolioSection() {
  return (
    <div className="section-lg">
      <div className="container">
        <PortfolioGrid
          filters={[
            { label: 'Show All', value: 'all' },
            { label: 'First', value: 'category-1' },
            { label: 'Second', value: 'category-2' },
            { label: 'Third', value: 'category-3' },
          ]}
          items={portfolioItems}
          className="row portfolio-grid g-4 gy-md-5 g-xl-5"
          itemClassName="col-12 col-md-6"
          filterClassName="filter text-center mb-5"
        />
      </div>
    </div>
  );
}

export default function PortfolioList() {
  return (
    <>
      <PortfolioSection />
    </>
  );
}
