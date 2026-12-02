import PortfolioGrid from '@/components/ui/PortfolioGrid';
import { portfolioItems } from '@/data/portfolio';
import ClientsSection from '@/components/sections/ClientsSection';
import AwardsSection from '@/components/sections/AwardsSection';

function HeroSection() {
  return (
    <div className="section-lg">
      <div className="container">
        <h2 className="display-1 fw-medium text-xl-end">Good Design is Obvious</h2>
        <h1 className="display-1 fw-bold stroke-text">Great Design is Transparent</h1>
      </div>
    </div>
  );
}

function PortfolioSection() {
  return (
    <div className="section-lg pt-0">
      <div className="container">
        <PortfolioGrid
          filters={[
            { label: 'Show All', value: 'all' },
            { label: 'First', value: 'category-1' },
            { label: 'Second', value: 'category-2' },
            { label: 'Third', value: 'category-3' },
          ]}
          items={portfolioItems.slice(0, 4)}
          className="row g-4 gy-md-5 g-lg-5 portfolio-grid"
          itemClassName="col-12 col-md-6"
          filterClassName="filter mb-4 mb-lg-5 text-center"
        />
      </div>
    </div>
  );
}

export default function PortfolioHome() {
  return (
    <>
      <HeroSection />
      <PortfolioSection />
      <ClientsSection />
      <AwardsSection />
    </>
  );
}
