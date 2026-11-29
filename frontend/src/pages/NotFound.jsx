import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section not-found">
      <div className="container">
        <p className="eyebrow">404 · PAGE NOT FOUND</p>
        <h1>This page isn't available.</h1>
        <p>The page may have moved or the address may be incorrect.</p>
        <Link className="button button-dark" to="/">Return to homepage</Link>
      </div>
    </section>
  );
}
