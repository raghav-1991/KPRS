/** Numbered service box (big stroke number + icon/title/text). */
export default function OrderBox({ number, icon, title, text }) {
  return (
    <div className="order-box">
      <div className="order">
        <h2 className="display-4 fw-semi-bold stroke-text">{number}</h2>
      </div>
      <div>
        {icon && <i className={`bi ${icon} mb-2`}></i>}
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </div>
  );
}
