import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import navigation from '@/data/navigation';
import site from '@/config/site';
import { logo } from '@/data/kprs';

/** Router link for items with a page; inert placeholder for items not built yet. */
function MenuLink({ item, className }) {
  if (item.to) {
    return (
      <NavLink className={className} to={item.to} end>
        {item.label}
      </NavLink>
    );
  }
  return (
    <a className={className} href="#" onClick={(e) => e.preventDefault()}>
      {item.label}
    </a>
  );
}

function isActiveBranch(item, pathname) {
  if (item.to === pathname) return true;
  return (item.children || []).some((child) => isActiveBranch(child, pathname));
}

/** Toggle button injected by functions.js in the original template (mobile only). */
function DropdownToggle({ open, onClick, className, label }) {
  return (
    <a
      className={`${className}${open ? ' active' : ''}`}
      href="#"
      role="button"
      aria-expanded={open}
      aria-label={`${open ? "Close" : "Open"} ${label} menu`}
      onClick={(e) => {
        e.preventDefault();
        onClick();
      }}
    >
      <i className="bi bi-chevron-down"></i>
    </a>
  );
}

function DropdownItem({ item }) {
  const [open, setOpen] = useState(false);

  if (!item.children) {
    return (
      <li className="nav-dropdown-item">
        <MenuLink className="nav-dropdown-link" item={item} />
      </li>
    );
  }

  return (
    <li className="nav-dropdown-item">
      <a className="nav-dropdown-link sd-toggle" href="#" onClick={(e) => e.preventDefault()}>
        {item.label}
      </a>
      <ul className={`nav-subdropdown${open ? ' show' : ''}`}>
        {item.children.map((child) => (
          <li className="nav-subdropdown-item" key={child.label}>
            <MenuLink className="nav-subdropdown-link" item={child} />
          </li>
        ))}
      </ul>
      <DropdownToggle className="nav-subdropdown-toggle" label={item.label} open={open} onClick={() => setOpen((v) => !v)} />
    </li>
  );
}

function NavItem({ item, pathname }) {
  const [open, setOpen] = useState(false);
  const active = isActiveBranch(item, pathname);

  if (!item.children) {
    return (
      <li className="nav-item">
        <MenuLink className="nav-link" item={item} />
      </li>
    );
  }

  return (
    <li className="nav-item">
      {item.to ? (
        // parent with its own page (e.g. Contact us) – link + dropdown
        <NavLink className={`nav-link${active ? ' active' : ''}`} to={item.to} end>
          {item.label}
        </NavLink>
      ) : (
        <a href="#" className={`nav-link${active ? ' active' : ''}`} onClick={(e) => e.preventDefault()}>
          {item.label}
        </a>
      )}
      <ul className={`nav-dropdown${open ? ' show' : ''}`}>
        {item.children.map((child) => (
          <DropdownItem item={child} key={child.label} />
        ))}
      </ul>
      <DropdownToggle className="nav-dropdown-toggle" label={item.label} open={open} onClick={() => setOpen((v) => !v)} />
    </li>
  );
}

/**
 * withPlaceholder: adds an 80px spacer so content starts below the fixed header
 * (the original Contact/Pricing/Services/Team pages render without it).
 */
export default function Header({ withPlaceholder = true }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);

  // Frosted background once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu on navigation
  useEffect(() => setMenuOpen(false), [pathname]);

  // Close when clicking outside the menu (same as the original script)
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onClick = (e) => {
      if (menuRef.current?.contains(e.target) || toggleRef.current?.contains(e.target)) return;
      setMenuOpen(false);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [menuOpen]);

  return (
    <>
      {withPlaceholder && <div className="header-placeholder"></div>}
      <div className={`header${withPlaceholder ? ' with-placeholder' : ''}${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container-fluid">
          {/* Logo */}
          <div className="header-logo">
            <Link to="/" aria-label={`${site.name} – Home`}>
              <img src={logo} alt="KPRS Transformers" className="k-header-logo" width="300" height="84" />
            </Link>
          </div>
          {/* Menu */}
          <div className={`header-menu${menuOpen ? ' show' : ''}`} ref={menuRef}>
            <ul className="nav">
              {navigation.map((item) => (
                <NavItem item={item} pathname={pathname} key={item.label} />
              ))}
            </ul>
            {/* Mobile Menu Close button */}
            <button id="menu-close" className="button-circle button-circle-sm" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
              <i className="bi bi-x-lg"></i>
            </button>
          </div>
          {/* Mobile Menu Toggle */}
          <button className="menu-toggle" ref={toggleRef} onClick={() => setMenuOpen(true)}>
            Menu
            <span></span>
          </button>
        </div>
      </div>
    </>
  );
}
