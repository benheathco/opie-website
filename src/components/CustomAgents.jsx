import { Link } from 'react-router-dom';
import Placeholder from './Placeholder.jsx';

export default function CustomAgents() {
  return (
    <section className="agents">
      <div className="agents-card">
        <div className="agents-glow" />
        <div className="agents-text">
          <span className="eyebrow">Custom Agents</span>
          <h2>Build your own agents for policy-driven automations</h2>
          <p>
            Define scope boundaries, retrieval rules, response formatting, compliance
            constraints, and tone. Deploy them alongside Opie's specialist teams or as
            standalone tools for your team.
          </p>
          <Link className="btn-teal" to="/request-invite">
            Request an Invite <span className="chevron">&rsaquo;</span>
          </Link>
        </div>
        <div className="agents-media">
          <Placeholder label="agent builder" variant="dark" />
        </div>
      </div>
    </section>
  );
}
