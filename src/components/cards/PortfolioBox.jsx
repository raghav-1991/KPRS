import SmartLink from '@/components/ui/SmartLink';

export default function PortfolioBox({ image, title, href = '#', categories = [] }) {
  return (
    <div className="portfolio-box">
      {/* Image */}
      <div className="portfolio-img">
        <SmartLink href={href}>
          <img src={image} alt={title} />
        </SmartLink>
      </div>
      <div className="pt-4">
        {/* Categories */}
        <ul className="list-inline-dot sm-heading mb-2">
          {categories.map((category, i) => (
            <li key={i}>
              <SmartLink className="link-hover" href={category.href}>
                {category.label}
              </SmartLink>
            </li>
          ))}
        </ul>
        {/* Caption */}
        <h2>
          <SmartLink className="link-hover-2" href={href}>
            {title}
          </SmartLink>
        </h2>
      </div>
    </div>
  );
}
