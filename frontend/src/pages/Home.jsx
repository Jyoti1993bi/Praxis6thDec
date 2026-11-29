import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading.jsx';
import ServiceCard from '../components/ServiceCard.jsx';

const services = [
  {
    number: '01',
    title: 'Production rate optimization',
    description: 'Find practical ways to improve output and make better use of machines, manpower and production capacity.',
    points: ['Bottleneck identification', 'Cycle-time and workflow review', 'Resource utilization'],
  },
  {
    number: '02',
    title: 'Quality assurance',
    description: 'Strengthen quality practices to improve product consistency and reduce avoidable defects and rework.',
    points: ['Defect and rejection analysis', 'Root-cause problem solving', 'Quality process standardization'],
  },
  {
    number: '03',
    title: 'Process improvement',
    description: 'Review day-to-day operations and simplify the way work moves through your manufacturing process.',
    points: ['Workflow assessment', 'Waste and delay reduction', 'Smarter working methods'],
  },
];

const benefits = [
  ['Practical recommendations', 'Advice grounded in real manufacturing environments and the realities of the factory floor.'],
  ['People-focused improvement', 'Engage supervisors and teams so better processes can become everyday working habits.'],
  ['Progress you can measure', 'Agree operational baselines and review relevant production and quality indicators.'],
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-image" role="img" aria-label="Modern manufacturing facility and production equipment" />
        <div className="hero-shade" />
        <div className="container hero-content">
          <p className="eyebrow eyebrow-light">SENIOR PRODUCTION CONSULTANT &amp; ADVISOR</p>
          <h1>Make every production hour work harder.</h1>
          <p className="hero-subtitle">
            Practical manufacturing guidance to improve production efficiency, strengthen product quality and build teams that deliver.
          </p>
          <div className="hero-actions">
            <Link className="button button-accent" to="/contact">Book a consultation <span aria-hidden="true">↗</span></Link>
            <Link className="button button-outline-light" to="/services">Explore services</Link>
          </div>
          <div className="hero-note">
            <span className="hero-note-number">30</span>
            <span><strong>Years of manufacturing experience</strong><small>Experience-led. Practical. Sincere.</small></span>
          </div>
        </div>
        <div className="hero-vertical-label">MANUFACTURING EXCELLENCE</div>
      </section>

      <section className="trust-strip">
        <div className="container trust-grid">
          <div><strong>30 Years</strong><span>Industry experience</span></div>
          <div><strong>Production</strong><span>Efficiency and output</span></div>
          <div><strong>Quality</strong><span>Consistency and control</span></div>
          <div><strong>People</strong><span>Leadership and teamwork</span></div>
        </div>
      </section>

      <section className="section section-about-preview">
        <div className="container split-layout">
          <div className="about-photo-wrap">
            <img
              className="about-photo"
              src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1000&q=85"
              alt="Manufacturing professional reviewing a production process"
              loading="lazy"
            />
            <div className="photo-caption"><span>30</span><p>Years of experience<br />in manufacturing</p></div>
          </div>
          <div className="about-preview-copy">
            <SectionHeading
              eyebrow="EXPERIENCE THAT WORKS ON THE FACTORY FLOOR"
              title="Manufacturing insight built over three decades."
              text="Better performance starts with understanding how people, processes and production systems work together."
            />
            <p className="body-copy">As a Senior Production Consultant and Advisor, I bring 30 years of manufacturing industry experience to the challenges businesses face every day. My approach is straightforward: listen carefully, understand the operation, identify practical improvements and support teams as they put them into practice.</p>
            <p className="body-copy">I value sincerity, transparency and solutions that make sense in the real working environment—not recommendations that simply look good on paper.</p>
            <Link className="text-link text-link-large" to="/about">Get to know me <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionHeading
            eyebrow="WHAT I HELP YOU IMPROVE"
            title="Practical support for stronger manufacturing operations."
            text="Focused consultancy across the areas that influence output, quality and day-to-day performance."
            align="center"
          />
          <div className="service-grid home-service-grid">
            {services.map((service) => <ServiceCard key={service.number} {...service} />)}
          </div>
          <div className="center-action"><Link className="button button-dark" to="/services">View all services <span aria-hidden="true">→</span></Link></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="A PRACTICAL PARTNERSHIP"
            title="Improvement should be visible in everyday operations."
            text="The aim is not change for its own sake. It is to help your people work with greater clarity, consistency and control."
            align="center"
          />
          <div className="benefit-grid">
            {benefits.map(([title, text], index) => (
              <article className="benefit-card" key={title}>
                <span className="benefit-index">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band-inner">
          <div>
            <p className="eyebrow eyebrow-light">START WITH A CONVERSATION</p>
            <h2>What could better manufacturing performance look like for your business?</h2>
            <p>Let's discuss your current challenges and identify where practical improvements may be possible.</p>
          </div>
          <Link className="button button-accent" to="/contact">Let's talk <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  );
}
