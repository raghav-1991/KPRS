import { AwardBox, ProgressBox } from '@/components/cards';
import { awards } from '@/data/awards';
import { skills } from '@/data/skills';
import TeamGridSection from '@/components/sections/TeamGridSection';
import ClientsTextSection from '@/components/sections/ClientsTextSection';

function AwardsSection() {
  return (
    <div className="section-lg pt-0">
      <div className="container">
        <div className="row g-4 g-xxl-5 align-items-center">
          <div className="col-12 col-lg-6">
            <div className="row g-4">
              {skills.map((item) => (
                <div key={item.id} className="col-12">
                  <ProgressBox {...item} />
                </div>
              ))}
            </div>
          </div>
          {awards.map((item) => (
            <div key={item.id} className="col-12 col-lg-6">
              <AwardBox {...item} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Team() {
  return (
    <>
      <TeamGridSection className="section-lg" />
      <AwardsSection />
      <ClientsTextSection />
    </>
  );
}
