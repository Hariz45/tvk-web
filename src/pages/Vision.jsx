import { timelineSteps } from '../data/content';
import Timeline from '../components/Timeline';
import './Vision.css';

export default function Vision() {
  return (
    <section className="section container vision">
      <span className="eyebrow">Election Vision</span>
      <h1 className="section-title">From the ground up</h1>
      <p className="section-sub">
        TVK's campaign is organised as a sequence of grassroots stages — each one feeding the next,
        from door-to-door listening to a public, trackable development roadmap.
      </p>
      <div className="vision__layout">
        <Timeline steps={timelineSteps} />
        <div className="vision__note card-surface">
          <h4>Transparent Governance Commitment</h4>
          <p>Every stage above is tracked publicly. Volunteers log outreach numbers weekly, and development milestones are reviewed at open constituency meetings.</p>
        </div>
      </div>
    </section>
  );
}
