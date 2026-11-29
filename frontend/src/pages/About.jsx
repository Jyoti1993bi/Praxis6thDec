import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading.jsx';

const values = [
  ['Integrity', 'Offer honest advice and recommendations based on the actual operating situation.'],
  ['Practical thinking', 'Focus on improvements that teams can understand, apply and sustain.'],
  ['Continuous improvement', 'Look for consistent progress in processes, quality and productivity.'],
  ['Respect for people', 'Recognize the contribution of operators, supervisors and leaders in every improvement.'],
];

export default function About() {
  return (
    <>
      <section className="page-hero page-hero-about">
        <div className="container page-hero-content">
          <p className="eyebrow eyebrow-light">ABOUT THE CONSULTANT</p>
          <h1>Experience, sincerity and a practical approach to manufacturing.</h1>
          <p>Three decades of industry experience, focused on helping manufacturing teams do better work.</p>
        </div>
      </section>

      <section className="section">
        <div className="container split-layout about-main-layout">
          <div>
            <SectionHeading eyebrow="MY PROFESSIONAL JOURNEY" title="Thirty years of learning from real manufacturing challenges." />
            <p className="body-copy">I am a Senior Production Consultant and Advisor with 30 years of experience in manufacturing industries. Over the course of my career, I have developed a practical understanding of production operations, process improvement, quality assurance and the importance of effective team leadership.</p>
            <p className="body-copy">Every manufacturing operation has its own pressures and priorities. I believe sound improvement begins by listening to the people closest to the process, understanding the facts and identifying what will make a meaningful difference.</p>
            <p className="body-copy">My commitment is to provide sincere guidance, communicate clearly and focus on recommendations that are realistic for the organization and its people.</p>
            <Link className="button button-dark about-button" to="/contact">Discuss your requirements <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="about-side-image">
            <img src="https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1000&q=85" alt="Industrial manufacturing production line" loading="lazy" />
            <div className="experience-stamp"><strong>30</strong><span>YEARS OF<br />EXPERIENCE</span></div>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionHeading eyebrow="WHAT GUIDES MY WORK" title="The values behind every recommendation." align="center" />
          <div className="values-grid">
            {values.map(([title, text], index) => (
              <article className="value-card" key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
