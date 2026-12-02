import { Link } from 'react-router-dom';
import { TeamBox } from '@/components/cards';
import { teamMembers } from '@/data/team';

export default function TeamSection({ className = 'section-lg' }) {
  return (
    <div className={className}>
      <div className="container">
        <div className="row">
          <div className="col-12 col-md-10 offset-md-1 col-lg-8 offset-lg-2">
            <h6 className="title-heading">Team Members</h6>
            <h2 className="display-3 fw-medium">Meet Our Team</h2>
            <p>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolorem obcaecati, placeat nemo natus deleniti iusto labore quod
              quisquam quasi iure dolore architecto maxime beatae
            </p>
          </div>
        </div>
        <div className="row g-4 g-xxl-5 mt-4">
          {teamMembers.slice(0, 3).map((item) => (
            <div key={item.id} className="col-12 col-sm-6 col-lg-4" data-cue="fadeIn">
              <TeamBox {...item} />
            </div>
          ))}
        </div>
        <div className="text-center mt-4">
          <Link to="/team" className="button button-lg" data-cue="fadeIn">
            View All Members
          </Link>
        </div>
      </div>
    </div>
  );
}
