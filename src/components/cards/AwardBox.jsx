export default function AwardBox({ title, year, text }) {
  return (
    <div className="fancy-box">
      <h3>{title}</h3>
      <h6 className="sm-heading">{year}</h6>
      <p>{text}</p>
    </div>
  );
}
