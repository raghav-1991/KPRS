import { BlogPostBox } from '@/components/cards';
import { blogFullwidth } from '@/assets/images';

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
    readMore: 'Continue Reading',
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
    readMore: 'Continue Reading',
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
    readMore: 'Continue Reading',
  },
];

function BlogPostsSection() {
  return (
    <div className="section-lg">
      <div className="container">
        <div className="row">
          <div className="col-12 col-md-10 offset-md-1 col-lg-8 offset-lg-2">
            <div className="row g-5">
              {blogPosts.map((item) => (
                <div key={item.id} className="col-12">
                  <BlogPostBox {...item} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BlogListFullwidth() {
  return (
    <>
      <BlogPostsSection />
    </>
  );
}
