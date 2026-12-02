import { Link } from 'react-router-dom';

function NotFoundSection() {
  return (
    <div className="section-lg">
      <div className="container">
        <div className="row">
          <div className="col-12 col-lg-10 offset-lg-1 col-xl-8 offset-xl-2">
            <h1 className="display-1 fw-bold stroke-text hero-text">404</h1>
            <h2 className="fw-light">Sorry, It appears that the page you were looking for doesn't exist or might have been moved.</h2>
            <Link to="/" className="button button-lg mt-4">
              Go Back
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function NotFound() {
  return (
    <>
      <NotFoundSection />
    </>
  );
}
