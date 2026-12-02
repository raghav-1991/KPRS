import ProgressBar from '@/components/ui/ProgressBar';

export default function ProgressBox({ title, value }) {
  return (
    <div className="progress-box">
      <h6 className="sm-heading">{title}</h6>
      <ProgressBar value={value} />
    </div>
  );
}
