import GallerySection from '@/components/sections/GallerySection';

function ProjectDescriptionSection() {
  return (
    <div className="section">
      <div className="container">
        <div className="row">
          <div className="col-12 col-lg-10 offset-lg-1 col-xl-8 offset-xl-2">
            <h1 className="display-4 fw-normal">Project Title</h1>
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Reiciendis repellendus sunt nobis eaque. Maxime id accusamus fugit
              accusantium, quo sit aperiam molestiae blanditiis, optio quidem cumque consequuntur ullam sapiente dolorem.
            </p>
          </div>
        </div>
        <div className="row g-4 mt-4">
          <div className="col-12 col-lg-6 col-xl-3">
            <div className="fancy-box">
              <h6 className="sm-heading">Services</h6>
              <ul className="list-inline-dot">
                <li>Service 1</li>
                <li>Service 2</li>
              </ul>
            </div>
          </div>
          <div className="col-12 col-lg-6 col-xl-3">
            <div className="fancy-box">
              <h6 className="sm-heading">Client</h6>
              <span>FlaTheme</span>
            </div>
          </div>
          <div className="col-12 col-lg-6 col-xl-3">
            <div className="fancy-box">
              <h6 className="sm-heading">Duration</h6>
              <span>132 Hours</span>
            </div>
          </div>
          <div className="col-12 col-lg-6 col-xl-3">
            <div className="fancy-box">
              <h6 className="sm-heading">Project Link</h6>
              <a className="link-hover" href="#">
                www.flatheme.net
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PortfolioSingle() {
  return (
    <>
      <ProjectDescriptionSection />
      <GallerySection />
    </>
  );
}
