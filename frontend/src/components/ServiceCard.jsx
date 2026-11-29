import { Link } from 'react-router-dom';

export default function ServiceCard({ number, title, description, points }) {
  return (
    <article className="service-card">
      <div className="service-card-top">
        <span className="service-number">{number}</span>
        <span className="service-arrow" aria-hidden="true">↗</span>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <ul className="check-list compact-list">
        {points.map((point) => <li key={point}>{point}</li>)}
      </ul>
      <Link className="text-link" to="/contact">Discuss this service <span aria-hidden="true">→</span></Link>
    </article>
  );
}
