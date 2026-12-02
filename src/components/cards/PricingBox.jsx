import SmartLink from '@/components/ui/SmartLink';

export default function PricingBox({ icon, name, features = [], price, period = '/monthly', buttonText = 'Make Order', href = '#' }) {
  return (
    <div className="fancy-box">
      <div className="inline-flex align-items-center">
        <div className="icon-box me-2">
          <i className={`bi ${icon}`}></i>
        </div>
        <div className="d-inline-block">
          <h6 className="font-small uppercase letter-spacing-1">{name}</h6>
        </div>
      </div>
      <ul className="list-unstyled mt-4">
        {features.map((feature) => (
          <li key={feature}>
            <i className="bi bi-check pe-2"></i>
            {feature}
          </li>
        ))}
      </ul>
      <div className="mt-4">
        <div className="d-inline-block">
          <h1 className="display-3 line-height-100 m-0">{price}</h1>
        </div>
        <div className="d-inline-block">
          <span>{period}</span>
        </div>
      </div>
      <SmartLink className="button button-font-2 mt-4" href={href}>
        {buttonText}
      </SmartLink>
    </div>
  );
}
