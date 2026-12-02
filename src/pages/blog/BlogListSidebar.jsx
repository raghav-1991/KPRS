import { BlogPostBox } from '@/components/cards';
import { blogFullwidth, sidebarPost } from '@/assets/images';

const blogPosts = [
  {
    id: 1,
    title: 'Blog Post Title',
    image: blogFullwidth,
    href: '/blog/single',
    category: { label: 'Category', href: '#' },
    author: { label: 'by Admin', href: '#' },
    date: { label: 'Nov 4', href: '#' },
    excerpt:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt vitae eos corrupti culpa molestias ab soluta aperiam nesciunt deleniti, eum iure sint ex illum, excepturi unde odio',
  },
  {
    id: 2,
    title: 'Blog Post Title',
    image: blogFullwidth,
    href: '/blog/single',
    category: { label: 'Category', href: '#' },
    author: { label: 'by Admin', href: '#' },
    date: { label: 'Nov 4', href: '#' },
    excerpt:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt vitae eos corrupti culpa molestias ab soluta aperiam nesciunt deleniti, eum iure sint ex illum, excepturi unde odio',
  },
  {
    id: 3,
    title: 'Blog Post Title',
    image: blogFullwidth,
    href: '/blog/single',
    category: { label: 'Category', href: '#' },
    author: { label: 'by Admin', href: '#' },
    date: { label: 'Nov 4', href: '#' },
    excerpt:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt vitae eos corrupti culpa molestias ab soluta aperiam nesciunt deleniti, eum iure sint ex illum, excepturi unde odio',
  },
];

function BlogPostsSection() {
  return (
    <div className="section-lg">
      <div className="container">
        <div className="row g-5">
          <div className="col-12 col-lg-7 col-xl-8">
            <div className="row g-5 pe-xl-5">
              {blogPosts.map((item) => (
                <div key={item.id} className="col-12">
                  <BlogPostBox {...item} />
                </div>
              ))}
            </div>
          </div>
          <div className="col-12 col-lg-5 col-xl-4">
            {/* Categories */}
            <div className="fancy-box">
              <h6 className="title-heading">Categories</h6>
              <ul className="list-unstyled mt-3">
                <li>
                  <a className="link-hover" href="#">
                    Category One
                  </a>
                  <span className="ps-2">- 2</span>
                </li>
                <li>
                  <a className="link-hover" href="#">
                    Category Two
                  </a>
                  <span className="ps-2">- 4</span>
                </li>
                <li>
                  <a className="link-hover" href="#">
                    Category Three
                  </a>
                  <span className="ps-2">- 3</span>
                </li>
                <li>
                  <a className="link-hover" href="#">
                    Category Four
                  </a>
                  <span className="ps-2">- 5</span>
                </li>
              </ul>
            </div>
            {/* Trending Posts */}
            <div className="fancy-box mt-4">
              <h6 className="title-heading mb-4">Trending Posts</h6>
              <div className="sidebar-post mt-3">
                <div className="post-img">
                  <a href="#">
                    <img src={sidebarPost} alt="" />
                  </a>
                </div>
                <div className="post-title">
                  <h6 className="mb-0">
                    <a href="#">Trending Post Title</a>
                  </h6>
                  <span className="font-small">Posted on Nov 22</span>
                </div>
              </div>
              <div className="sidebar-post mt-3">
                <div className="post-img">
                  <a href="#">
                    <img src={sidebarPost} alt="" />
                  </a>
                </div>
                <div className="post-title">
                  <h6 className="mb-0">
                    <a href="#">Trending Post Title</a>
                  </h6>
                  <span className="font-small">Posted on Nov 22</span>
                </div>
              </div>
              <div className="sidebar-post mt-3">
                <div className="post-img">
                  <a href="#">
                    <img src={sidebarPost} alt="" />
                  </a>
                </div>
                <div className="post-title">
                  <h6 className="mb-0">
                    <a href="#">Trending Post Title</a>
                  </h6>
                  <span className="font-small">Posted on Nov 22</span>
                </div>
              </div>
            </div>
            {/* Tags */}
            <div className="fancy-box mt-4">
              <h6 className="title-heading">Tags</h6>
              <ul className="list-inline-lg mt-3">
                <li>
                  <a className="link-hover" href="#">
                    #Tag 1
                  </a>
                </li>
                <li>
                  <a className="link-hover" href="#">
                    #Tag 2
                  </a>
                </li>
                <li>
                  <a className="link-hover" href="#">
                    #Tag 3
                  </a>
                </li>
                <li>
                  <a className="link-hover" href="#">
                    #Tag 4
                  </a>
                </li>
                <li>
                  <a className="link-hover" href="#">
                    #Tag 5
                  </a>
                </li>
              </ul>
            </div>
            {/* Archive */}
            <div className="fancy-box mt-4">
              <h6 className="title-heading">Archive</h6>
              <ul className="list-unstyled mt-3">
                <li>
                  <a className="link-hover" href="#">
                    November 2023
                  </a>
                </li>
                <li>
                  <a className="link-hover" href="#">
                    October 2023
                  </a>
                </li>
                <li>
                  <a className="link-hover" href="#">
                    September 2023
                  </a>
                </li>
                <li>
                  <a className="link-hover" href="#">
                    August 2023
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BlogListSidebar() {
  return (
    <>
      <BlogPostsSection />
    </>
  );
}
