import { useMemo, useState } from 'react';
import PortfolioBox from '@/components/cards/PortfolioBox';

/**
 * Filterable portfolio grid (replaces MixItUp).
 * filters: [{ label, value }] – value 'all' shows everything
 * items:   PortfolioBox props + `category` (matched against filter value)
 */
export default function PortfolioGrid({
  filters,
  items,
  className = 'row portfolio-grid g-4 gy-md-5 g-xl-5',
  itemClassName = 'col-12 col-md-6',
  filterClassName = 'filter text-center mb-5',
}) {
  const [active, setActive] = useState('all');
  const visible = useMemo(() => (active === 'all' ? items : items.filter((item) => item.category === active)), [active, items]);

  return (
    <>
      {filters && (
        <div className={filterClassName}>
          <ul>
            {filters.map((f) => (
              <li
                key={f.value}
                className={active === f.value ? 'mixitup-control-active' : undefined}
                onClick={() => setActive(f.value)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActive(f.value)}
              >
                {f.label}
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className={className}>
        {visible.map((item) => (
          <div className={`${itemClassName} portfolio-item ${item.category} fade-in-item`} key={item.id}>
            <PortfolioBox {...item} />
          </div>
        ))}
      </div>
    </>
  );
}
