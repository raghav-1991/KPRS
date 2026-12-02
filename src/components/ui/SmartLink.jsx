import { Link } from 'react-router-dom';

/**
 * Renders a router <Link> for internal paths ("/…") and a plain <a> otherwise.
 * A missing href or "#" renders an inert placeholder link (no navigation, no jump to top).
 */
export default function SmartLink({ href = '#', children, onClick, ...rest }) {
  if (typeof href === 'string' && href.startsWith('/')) {
    return (
      <Link to={href} onClick={onClick} {...rest}>
        {children}
      </Link>
    );
  }
  if (!href || href === '#') {
    return (
      <a
        href="#"
        onClick={(e) => {
          e.preventDefault();
          onClick?.(e);
        }}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <a href={href} onClick={onClick} {...rest}>
      {children}
    </a>
  );
}
