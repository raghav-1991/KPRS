import SmartLink from '@/components/ui/SmartLink';

export default function ClientBox({ logo, href = '#', name = '' }) {
  return (
    <div className="client-box">
      <SmartLink href={href}>
        <img src={logo} alt={name} />
      </SmartLink>
    </div>
  );
}
