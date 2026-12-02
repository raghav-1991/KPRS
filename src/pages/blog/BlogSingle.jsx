import GallerySection from '@/components/sections/GallerySection';

function PostHeaderSection() {
  return (
    <div className="section">
      <div className="container">
        <div className="row">
          <div className="col-12 col-lg-10 offset-lg-1 col-xl-8 offset-xl-2">
            <h1 className="display-4 fw-normal">Blog Post Title</h1>
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Reiciendis repellendus sunt nobis eaque. Maxime id accusamus fugit
              accusantium, quo sit aperiam molestiae blanditiis, optio quidem cumque consequuntur ullam sapiente dolorem.
            </p>
          </div>
        </div>
        <div className="row g-4 mt-4">
          <div className="col-12 col-lg-6 col-xl-3">
            <div className="fancy-box">
              <h6 className="sm-heading">Category</h6>
              <ul className="list-inline-dot">
                <li>
                  <a className="link-hover" href="#">
                    Category 1
                  </a>
                </li>
                <li>
                  <a className="link-hover" href="#">
                    Category 2
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-12 col-lg-6 col-xl-3">
            <div className="fancy-box">
              <h6 className="sm-heading">Posted by</h6>
              <span>FlaTheme</span>
            </div>
          </div>
          <div className="col-12 col-lg-6 col-xl-3">
            <div className="fancy-box">
              <h6 className="sm-heading">Tags</h6>
              <ul className="list-inline-lg">
                <li>
                  <a className="link-hover" href="#">
                    #Tag1
                  </a>
                </li>
                <li>
                  <a className="link-hover" href="#">
                    #Tag2
                  </a>
                </li>
                <li>
                  <a className="link-hover" href="#">
                    #Tag3
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-12 col-lg-6 col-xl-3">
            <div className="fancy-box">
              <h6 className="sm-heading">Posted on</h6>
              <span>Nov 23, 2023</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BlogSingle() {
  return (
    <>
      <PostHeaderSection />
      <GallerySection />
    </>
  );
}
