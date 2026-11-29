import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading.jsx';

const reasons = [
  ['30 years of industry experience', 'Bring three decades of manufacturing experience and practical operational understanding to the discussion.'],
  ['Advice shaped around your operation', 'Recommendations begin with your business priorities, process conditions and available resources.'],
  ['A focus on practical execution', 'Keep improvement actions clear, achievable and connected to the realities of day-to-day production.'],
  ['Quality and productivity together', 'Consider output, product quality, resource use and people as connected parts of performance.'],
  ['People are part of the solution', 'Work with supervisors and teams to support understanding, ownership and consistent working methods.'],
  ['A continuous improvement mindset', 'Review progress against agreed baselines and identify the next useful improvement opportunity.'],
];

const outcomes = [
  'Improved production efficiency and output',
  'Reduced avoidable waste, defects and delays',
  'More consistent product quality',
  'Better utilization of machines and manpower',
  'Clearer production monitoring and accountability',
  'Stronger team coordination and problem-solving',
];

export default function WhyChoose() {
  return (
    <>
      <section className="page-hero page-hero-why">
        <div className="container page-hero-content">
          <p className="eyebrow eyebrow-light">WHY WORK WITH ME</p>
          <h1>Manufacturing advice grounded in experience—not guesswork.</h1>
          <p>Clear thinking, practical recommendations and respect for the people who make production happen.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="THE VALUE I BRING" title="A practical partner for your manufacturing improvement journey." text="The best approach depends on your current situation. My role is to help you see the process clearly and decide where focused effort can make a difference." align="center" />
          <div className="reasons-grid">
            {reasons.map(([title, text], index) => (
              <article className="reason-card" key={title}>
                <span className="reason-number">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container outcome-layout">
          <div>
            <SectionHeading eyebrow="POTENTIAL BUSINESS BENEFITS" title="Improvements that matter to manufacturing operations." text="A structured improvement initiative can help your business work towards outcomes such as:" />
            <p className="small-note">Specific results and financial returns depend on the starting performance, operating environment and implementation. Targets should be agreed and measured against a baseline.</p>
          </div>
          <ul className="check-list outcome-list">
            {outcomes.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band-inner">
          <div>
            <p className="eyebrow eyebrow-light">A GOOD FIRST STEP</p>
            <h2>Start with your biggest production challenge.</h2>
            <p>One focused conversation can help clarify the problem and the next practical step.</p>
          </div>
          <Link className="button button-accent" to="/contact">Book a consultation <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  );
}
