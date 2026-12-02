import SmartLink from '@/components/ui/SmartLink';

export default function BlogPostBox({ image, title, href = '#', category, author, date, excerpt, readMore }) {
  return (
    <div className="blog-post-box">
      <div className="blog-img">
        <SmartLink className="blog-img-link" href={href}>
          <img src={image} alt={title} />
        </SmartLink>
        {category && (
          <div className="blog-category">
            <SmartLink className="button button-sm button-style-2 button-font-2" href={category.href}>
              {category.label}
            </SmartLink>
          </div>
        )}
      </div>
      <div className="pt-4">
        <ul className="list-inline-dot sm-heading mb-2">
          <li>
            <SmartLink className="link-hover" href={author?.href}>
              {author?.label}
            </SmartLink>
          </li>
          <li>
            <SmartLink className="link-hover" href={date?.href}>
              {date?.label}
            </SmartLink>
          </li>
        </ul>
        <h2>
          <SmartLink className="link-hover-2" href={href}>
            {title}
          </SmartLink>
        </h2>
        {excerpt && <p>{excerpt}</p>}
        {readMore && (
          <SmartLink className="button mt-4" href={href}>
            {readMore}
          </SmartLink>
        )}
      </div>
    </div>
  );
}
