import SmartLink from '@/components/ui/SmartLink';

const defaultSocials = [
  { icon: 'bi-facebook', href: '#', label: 'Facebook' },
  { icon: 'bi-twitter-x', href: '#', label: 'X' },
  { icon: 'bi-instagram', href: '#', label: 'Instagram' },
];

export default function TeamBox({ image, name, role, socials = defaultSocials }) {
  return (
    <div className="team-box">
      <div className="team-img">
        <img src={image} alt={name} />
        <div className="team-social">
          <ul className="list-inline">
            {socials.map((s) => (
              <li key={s.icon}>
                <SmartLink className="button-circle button-circle-sm button-circle-style-2" href={s.href} aria-label={s.label}>
                  <i className={`bi ${s.icon}`}></i>
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="pt-4 text-center">
        <h6 className="sm-heading">{role}</h6>
        <h3>{name}</h3>
      </div>
    </div>
  );
}
