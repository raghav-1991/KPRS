import ContactForm from '@/components/ui/ContactForm';
import GoogleMap from '@/components/ui/GoogleMap';

function ContactSection() {
  return (
    <div className="section-lg">
      <div className="container">
        <div className="row">
          <div className="col-12 col-md-10 offset-md-1 col-lg-8 offset-lg-2">
            <h6 className="title-heading">Contact Us</h6>
            <h2 className="display-3 fw-medium">Get In Touch</h2>
            <p>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolorem obcaecati, placeat nemo natus deleniti iusto labore quod
              quisquam quasi iure dolore architecto maxime beatae
            </p>
            <ul className="list-inline mt-4">
              <li>
                <a className="button-circle" href="#">
                  <i className="bi bi-facebook"></i>
                </a>
              </li>
              <li>
                <a className="button-circle" href="#">
                  <i className="bi bi-twitter-x"></i>
                </a>
              </li>
              <li>
                <a className="button-circle" href="#">
                  <i className="bi bi-instagram"></i>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="row g-5 mt-2">
          <div className="col-12 col-xl-8">
            {/* Contact Form */}
            <ContactForm />
          </div>
          <div className="col-12 col-xl-4">
            <h6 className="sm-heading">Support:</h6>
            <h3>+123 456 7890</h3>
            <div className="mt-4 mt-xl-5">
              <h6 className="sm-heading">Headquarters:</h6>
              <h3>551 Swanston Street, Melbourne Victoria 3053 Australia</h3>
            </div>
          </div>
        </div>
        <GoogleMap id="map1" latitude={51.513569} longitude={-0.123443} className="gmap gmap-md border-radius-1 mt-5" />
      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <>
      <ContactSection />
    </>
  );
}
