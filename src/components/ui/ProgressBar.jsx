import useInView from '@/hooks/useInView';

/** Animated progress bar – fills to `value`% when visible. */
export default function ProgressBar({ value }) {
  const [ref, inView] = useInView();
  return (
    <div className="animated-progress" ref={ref}>
      <div data-progress={value} style={{ width: inView ? `${value}%` : undefined }}></div>
    </div>
  );
}
