import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading.jsx';

const services = [
  {
    no: '01', title: 'Production Rate Optimization', summary: 'Improve output and make better use of available resources.',
    detail: 'Review production performance, identify constraints and explore practical ways to improve throughput without losing sight of safety, quality or people.',
    items: ['Production capacity and output analysis', 'Bottleneck and cycle-time review', 'Machine and manpower utilization', 'Production delay analysis', 'Daily production monitoring'],
  },
  {
    no: '02', title: 'Quality Assurance & Improvement', summary: 'Strengthen quality practices and product consistency.',
    detail: 'Evaluate quality processes and help teams focus on prevention, root-cause thinking and consistent execution at each relevant production stage.',
    items: ['Quality process evaluation', 'Defect and rejection analysis', 'Root-cause identification', 'Corrective action recommendations', 'In-process quality monitoring'],
  },
  {
    no: '03', title: 'Manufacturing Process Improvement', summary: 'Simplify operations, reduce waste and improve workflow.',
    detail: 'Understand how work moves through the operation and identify avoidable activities, delays and process gaps that limit performance.',
    items: ['Process and workflow assessment', 'Waste and delay identification', 'Standard operating procedures', 'Material movement review', 'Smart working methods'],
  },
  {
    no: '04', title: 'Team Leadership & Coaching', summary: 'Build stronger coordination, accountability and teamwork.',
    detail: 'Support supervisors and production teams with practical guidance that encourages communication, ownership and problem-solving.',
    items: ['Production team guidance', 'Supervisor development', 'Workplace communication', 'Team coordination', 'On-the-job coaching'],
  },
  {
    no: '05', title: 'Production Planning & Operational Excellence', summary: 'Bring structure and visibility to production activity.',
    detail: 'Review planning, scheduling and performance-monitoring practices to help teams make informed decisions and follow a consistent operating rhythm.',
    items: ['Production planning review', 'Scheduling and resource planning', 'KPI and performance review', 'Operational coordination', 'Improvement action tracking'],
  },
];

export default function Services() {
  return (
    <>
      <section className="page-hero page-hero-services">
        <div className="container page-hero-content">
          <p className="eyebrow eyebrow-light">CONSULTANCY SERVICES</p>
          <h1>Focused expertise for better manufacturing performance.</h1>
          <p>Practical support across production, quality, processes and people.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="HOW I CAN SUPPORT YOUR BUSINESS"
            title="The right improvement starts with the right understanding."
            text="Services can be tailored to your manufacturing environment, improvement priorities and available resources."
            align="center"
          />
          <div className="service-detail-list">
            {services.map((service) => (
              <article className="service-detail" key={service.no}>
                <div className="service-detail-number">{service.no}</div>
                <div className="service-detail-copy">
                  <p className="eyebrow">CONSULTANCY AREA</p>
                  <h2>{service.title}</h2>
                  <h3>{service.summary}</h3>
                  <p>{service.detail}</p>
                </div>
                <ul className="check-list">
                  {service.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band-inner">
          <div>
            <p className="eyebrow eyebrow-light">LET'S IDENTIFY THE OPPORTUNITY</p>
            <h2>Not sure which area needs attention first?</h2>
            <p>Share your current production or quality challenge and start with a focused discussion.</p>
          </div>
          <Link className="button button-accent" to="/contact">Discuss your challenge <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  );
}
