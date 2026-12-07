import { Link } from 'react-router-dom';
import { products } from '@/data/kprs';
import { BlurText, Eyebrow, ShimmerButton } from '@/components/effects';
import FrostedFolderLookbook from '@/components/ui/FrostedFolderLookbook';

/*
 * Our Products – a frosted KPRS-blue document folder (21st.dev Frosted Folder Lookbook).
 * It opens by itself when scrolled into view (click the folder / "Close products" to toggle) and
 * slides out the four transformer prints – photo, tags, description and a "Read more" button; each
 * print (button included) links to its product page. The folder area spans the panel (50 px side margins) so the prints can be large.
 * The fifth entry, Standards & Guidelines, is a link under the folder.
 * (The earlier card deck / grid version is in git history.)
 */

const transformers = products.filter((p) => !p.standards); // the 4 transformer products
const standards = products.find((p) => p.standards);

const sheets = transformers.map((p, i) => ({
  image: p.imageSm || p.image,
  alt: p.title,
  code: String(i + 1).padStart(2, '0'),
  title: p.title.replace(' Transformer', ''),
  detail: p.tags.map((t) => t.label).join(' · '),
  text: p.text,
  cta: 'Read more',
  href: p.href,
}));

export default function HomeProducts() {
  return (
    <section className="section-box">
      <div className="section-lg k-panel">
        <div className="container">
          <div className="k-section-head text-center">
            <Eyebrow>What we make</Eyebrow>
            <BlurText text="Our Products" className="k-section-title mt-3" highlight={['Products']} />
            <p className="k-lead mx-auto">
              Distribution, power, furnace, solar, dry type and special type transformers – built to each project’s requirements.
            </p>
          </div>
        </div>

        <div className="k-products-wide">
          <FrostedFolderLookbook
            className="k-products-folder"
            height=""
            title="Our Products"
            subtitle="KPRS Transformers"
            line="Bengaluru · Since 1992"
            footer="BIS · ISO 9001"
            wordmark="KPRS"
            sheets={sheets}
            openLabel="Open products"
            closeLabel="Close products"
            printMax={0.8}
            printRatio={1.5}
            printRatioCompact={1.85}
            openOnView={0.5}
          />
        </div>

        <div className="container">
          <div className="k-products-more">
            {standards && (
              <Link to={standards.href} className="k-products-std">
                <i className="bi bi-patch-check" aria-hidden="true"></i>
                Built to {standards.standards.join(', ')} – <strong>{standards.title}</strong>
              </Link>
            )}
            <ShimmerButton href="/gallery">View All Products</ShimmerButton>
          </div>
        </div>
      </div>
    </section>
  );
}
