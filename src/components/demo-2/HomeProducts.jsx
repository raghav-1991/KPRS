import { products } from '@/data/kprs';
import { BlurText, Eyebrow, ShimmerButton, SpotlightCard } from '@/components/effects';

export default function HomeProducts() {
  return (
    <section className="section-box">
      <div className="section-lg k-panel">
        <div className="container">
          <div className="k-section-head text-center">
            <Eyebrow>What we make</Eyebrow>
            <BlurText text="Our Products" className="k-section-title mt-3" highlight={['Products']} />
            <p className="k-lead mx-auto">
              Power, furnace duty, dry type and distribution transformers – designed, manufactured and tested in-house at Bangalore.
            </p>
          </div>

          <div className="row g-4 justify-content-center" data-cues="slideInUp">
            {products.map((product, i) => (
              <div className="col-12 col-sm-6 col-lg-4" key={product.title}>
                <SpotlightCard tilt className="k-product-card">
                  <div className="k-product-img">
                    {product.image ? (
                      <img src={product.image} alt={product.title} loading="lazy" />
                    ) : (
                      <div className="k-product-visual">
                        <i className="bi bi-patch-check"></i>
                        <div className="k-product-standards">
                          {product.standards.map((s) => (
                            <span key={s}>{s}</span>
                          ))}
                        </div>
                      </div>
                    )}
                    <span className="k-product-index">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <div className="k-product-body">
                    <h4>{product.title}</h4>
                    <p>{product.text}</p>
                    <ShimmerButton size="sm">Read more</ShimmerButton>
                  </div>
                </SpotlightCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
