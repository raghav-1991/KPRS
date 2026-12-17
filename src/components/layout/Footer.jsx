import SmartLink from '@/components/ui/SmartLink';
import { company, footerLegalLinks, footerProducts, footerQuickLinks } from '@/data/kprs';

/** Footer link list: links for built pages, inert labels for the rest. */
function LinkList({ items }) {
  return (
    <ul className="k-footer-links">
      {items.map((item) => (
        <li key={item.label}>
          {/* items without `to` are labels until their pages are built */}
          <SmartLink href={item.to || '#'}>
            <i className="bi bi-chevron-right"></i>
            {item.label}
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  return (
    <footer className="k-footer">
      <div className="section-box">
        <div className="k-footer-card">
          <div className="k-footer-glow" aria-hidden="true"></div>
          <div className="container">
            <div className="row g-5">
              {/* About */}
              <div className="col-12 col-lg-3">
                <h2 className="k-footer-heading">
                  About <span className="k-text-gradient">KPRS</span>
                </h2>
                <p className="mt-3">{company.about}</p>
                <ul className="k-socials">
                  {company.socials.map((s) => (
                    <li key={s.label}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                        <i className={`bi ${s.icon}`}></i>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick links */}
              <div className="col-6 col-md-4 col-lg-3">
                <h2 className="k-footer-title">Quick Links</h2>
                <LinkList items={footerQuickLinks} />
              </div>

              {/* Products */}
              <div className="col-6 col-md-4 col-lg-3">
                <h2 className="k-footer-title">Products</h2>
                <LinkList items={footerProducts} />
              </div>

              {/* Contact */}
              <div className="col-12 col-md-4 col-lg-3">
                <h2 className="k-footer-title">Contact Us</h2>
                <ul className="k-footer-contact">
                  <li>
                    <i className="bi bi-geo-alt"></i>
                    <span>{company.address}</span>
                  </li>
                </ul>
                {company.contacts.map((group) => (
                  <div className="k-footer-group" key={group.label}>
                    <span className="k-footer-group-label">{group.label}</span>
                    <ul className="k-footer-contact">
                      <li>
                        <i className="bi bi-envelope"></i>
                        <span>
                          <a href={`mailto:${group.email}`}>{group.email}</a>
                        </span>
                      </li>
                      <li>
                        <i className="bi bi-telephone"></i>
                        <span className="k-footer-phones">
                          {group.phones.map((p, i) => (
                            <span key={p.href}>
                              {i > 0 && <span className="k-footer-sep">/</span>}
                              <a href={p.href}>{p.label}</a>
                            </span>
                          ))}
                        </span>
                      </li>
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="py-4 pb-lg-5 k-footer-bottom">
        <div className="container">
          <div className="row g-2 align-items-center">
            <div className="col-12 col-lg-4 text-center text-lg-start">
              <p className="mb-0">{company.copyright}</p>
            </div>
            <div className="col-12 col-lg-4">
              <ul className="k-footer-legal">
                {footerLegalLinks.map((l) => (
                  <li key={l.to}>
                    <SmartLink href={l.to}>{l.label}</SmartLink>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-12 col-lg-4 text-center text-lg-end">
              <p className="mb-0">{company.name}</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
