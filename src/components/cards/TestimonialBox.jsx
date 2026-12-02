export default function TestimonialBox({ quote, name, role }) {
  return (
    <div className="testimonial-box">
      <div className="testimonial-content">
        <p className="fs-4 fw-normal fst-italic line-height-140">{quote}</p>
        <div className="mt-4">
          <h3>{name}</h3>
          <span className="sm-heading">{role}</span>
        </div>
      </div>
    </div>
  );
}
