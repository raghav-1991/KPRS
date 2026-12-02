import { AwardBox, ProgressBox } from '@/components/cards';
import { awards } from '@/data/awards';
import { skills } from '@/data/skills';

export default function AwardsSection({ className = 'section-lg pt-0' }) {
  return (
    <div className={className}>
      <div className="container">
        <div className="row g-4 g-xxl-5 align-items-center">
          <div className="col-12 col-lg-4">
            <div className="row g-4">
              {skills.map((item) => (
                <div key={item.id} className="col-12">
                  <ProgressBox {...item} />
                </div>
              ))}
            </div>
          </div>
          {awards.slice(0, 2).map((item) => (
            <div key={item.id} className="col-12 col-lg-4">
              <AwardBox {...item} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
