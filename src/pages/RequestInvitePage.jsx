import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAttribution } from '../lib/attribution.js';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || 'https://api.opie.sh').replace(/\/+$/, '');

const USE_CASE_OPTIONS = [
  { value: 'Compliance & regulatory ops', desc: 'Policies, obligations, approvals and evidence' },
  { value: 'Document review & extraction', desc: 'Contracts, filings, PDFs and structured tables' },
  { value: 'Audit trails & evidence packs', desc: 'Source-backed outputs ready for regulators' },
  { value: 'Client / investor onboarding & KYC', desc: 'Applications, checks and entity records' },
  { value: 'Internal AI assistant & vault', desc: 'Team knowledge base with governed access' },
  { value: 'Automated workflows & approvals', desc: 'Multi-step playbooks with human sign-off' },
  { value: 'Crypto / blockchain attribution', desc: 'Address labelling, tracing and settlement' },
  { value: 'Something else', desc: 'Tell us what you have in mind below' },
];

const WTP_OPTIONS = [
  { value: 'Under $50/mo', label: 'Under $50 / mo', hint: 'Solo or light personal use' },
  { value: '$50–$150/mo', label: '$50 – $150 / mo', hint: 'Small team getting started' },
  { value: '$150–$500/mo', label: '$150 – $500 / mo', hint: 'Growing operations team' },
  { value: '$500–$1,500/mo', label: '$500 – $1,500 / mo', hint: 'Multi-team regulated org' },
  { value: '$1,500+/mo', label: '$1,500+ / mo', hint: 'Enterprise / custom governance' },
  { value: 'Not sure yet', label: 'Not sure yet', hint: 'Depends on scope and ROI' },
];

const REGION_OPTIONS = [
  'Australia',
  'United States',
  'United Kingdom',
  'Canada',
  'Singapore',
  'European Union',
  'New Zealand',
  'Other',
];

const STEPS = [
  { number: 1, title: 'About you' },
  { number: 2, title: 'Your use case' },
  { number: 3, title: 'Pricing & rollout' },
];

const FIELD_STEP_MAP = {
  email: 1,
  name: 1,
  company: 1,
  role: 1,
  use_cases: 2,
  use_case_notes: 2,
  willingness_to_pay: 3,
  region: 3,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function parseBackendError(data) {
  if (!data || typeof data !== 'object') return null;
  for (const field of Object.keys(FIELD_STEP_MAP)) {
    const val = data[field];
    if (Array.isArray(val) && typeof val[0] === 'string' && val[0].trim()) {
      return { message: val[0], targetStep: FIELD_STEP_MAP[field] };
    }
    if (typeof val === 'string' && val.trim()) {
      return { message: val, targetStep: FIELD_STEP_MAP[field] };
    }
  }
  if (typeof data.detail === 'string' && data.detail.trim()) {
    return { message: data.detail, targetStep: null };
  }
  if (Array.isArray(data.non_field_errors) && typeof data.non_field_errors[0] === 'string') {
    return { message: data.non_field_errors[0], targetStep: null };
  }
  return null;
}

export default function RequestInvitePage() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [useCases, setUseCases] = useState([]);
  const [useCaseNotes, setUseCaseNotes] = useState('');
  const [willingnessToPay, setWillingnessToPay] = useState('');
  const [regionChoice, setRegionChoice] = useState('');
  const [customRegion, setCustomRegion] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState(''); // Honeypot

  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState('');

  const stepHeadingRef = useRef(null);
  const didMountRef = useRef(false);

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    stepHeadingRef.current?.focus();
  }, [step]);

  function toggleUseCase(value) {
    setUseCases((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  }

  function validateStep1() {
    const cleanEmail = email.trim();
    if (!cleanEmail || !EMAIL_RE.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return false;
    }
    if (!name.trim()) {
      setError('Please tell us your name.');
      return false;
    }
    setError('');
    return true;
  }

  function validateStep2() {
    if (useCases.length === 0) {
      setError('Please pick at least one use case (or choose "Something else").');
      return false;
    }
    setError('');
    return true;
  }

  function validateStep3() {
    if (!willingnessToPay) {
      setError('Please pick a pricing range (or choose "Not sure yet").');
      return false;
    }
    setError('');
    return true;
  }

  function handleNext(event) {
    event.preventDefault();
    if (step === 1 && !validateStep1()) return;
    if (step === 2 && !validateStep2()) return;
    setError('');
    setStep((s) => Math.min(3, s + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleBack() {
    setError('');
    setStep((s) => Math.max(1, s - 1));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!validateStep1()) {
      setStep(1);
      return;
    }
    if (!validateStep2()) {
      setStep(2);
      return;
    }
    if (!validateStep3()) {
      return;
    }

    setSubmitting(true);
    setError('');

    const attribution = getAttribution();
    const region =
      regionChoice === 'Other' ? customRegion.trim() || 'Other' : regionChoice;

    const payload = {
      email: email.trim().toLowerCase(),
      name: name.trim(),
      company: company.trim(),
      role: role.trim(),
      use_cases: useCases,
      use_case_notes: useCaseNotes.trim(),
      willingness_to_pay: willingnessToPay,
      region,
      website_url: websiteUrl,
      ...attribution,
    };

    try {
      const response = await fetch(`${API_BASE}/api/waitlist/apply/`, {
        method: 'POST',
        credentials: 'omit',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.status === 429) {
        setError('Too many requests from this network right now. Please try again in a little while.');
        return;
      }

      if (!response.ok) {
        let message = 'Something went wrong submitting your request. Please try again.';
        let targetStep = null;
        try {
          const parsed = parseBackendError(await response.json());
          if (parsed) {
            message = parsed.message;
            targetStep = parsed.targetStep;
          }
        } catch {
          // Keep default error message.
        }
        if (targetStep && targetStep !== step) {
          setStep(targetStep);
        }
        setError(message);
        return;
      }

      setSubmittedEmail(payload.email);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setError('We could not reach Opie right now. Check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedEmail) {
    return (
      <section className="invite-shell">
        <div className="invite-glow l" />
        <div className="invite-glow r" />
        <div className="invite-card invite-confirmed" role="status" aria-live="polite">
          <div className="invite-check" aria-hidden="true">✓</div>
          <span className="eyebrow">Early access</span>
          <h1 className="invite-title">You&apos;re on the list</h1>
          <p className="invite-lead">
            We&apos;re rolling out invites in waves. Thanks for sharing what you&apos;re looking to build with Opie.
          </p>
          <div className="invite-email-pill">
            We&apos;ll be in touch at <strong>{submittedEmail}</strong> when we have an update on your invite.
          </div>
          <div className="invite-confirmed-actions">
            <Link className="btn-teal" to="/">
              Back to home <span className="chevron">&rsaquo;</span>
            </Link>
            <Link className="invite-btn-ghost" to="/customers">
              Read customer stories
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="invite-shell">
      <div className="invite-glow l" />
      <div className="invite-glow r" />
      <div className="invite-wrap">
        <header className="invite-header">
          <span className="eyebrow">Invite-only early access</span>
          <h1 className="invite-title">Request an invite to Opie</h1>
          <p className="invite-lead">
            Tell us a little about your team and what you want to automate. It takes about a minute
            and helps us prioritise the right teams in each onboarding wave.
          </p>
        </header>

        <div className="invite-card">
          <nav className="invite-steps" aria-label="Application progress">
            {STEPS.map((item) => {
              const state =
                step === item.number ? 'active' : step > item.number ? 'done' : 'upcoming';
              return (
                <div
                  key={item.number}
                  className={`invite-step is-${state}`}
                  aria-current={state === 'active' ? 'step' : undefined}
                >
                  <span className="invite-step-num" aria-hidden="true">
                    {state === 'done' ? '✓' : item.number}
                  </span>
                  <span className="invite-step-label">{item.title}</span>
                </div>
              );
            })}
          </nav>

          <form onSubmit={step < 3 ? handleNext : handleSubmit} noValidate>
            {/* Hidden honeypot field — humans never see or fill this */}
            <div className="invite-hp" aria-hidden="true">
              <label htmlFor="invite-website-url">Website</label>
              <input
                id="invite-website-url"
                name="website_url"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
              />
            </div>

            {error && (
              <div className="invite-error" role="alert">
                {error}
              </div>
            )}

            {step === 1 && (
              <div className="invite-pane">
                <div className="invite-pane-head">
                  <h2 ref={stepHeadingRef} tabIndex={-1} className="invite-step-heading">
                    About you
                  </h2>
                  <p>Where should we send your invite link when your wave opens?</p>
                </div>

                <div className="invite-grid">
                  <div className="invite-field">
                    <label htmlFor="invite-email">
                      Work email <span className="invite-req">*</span>
                    </label>
                    <input
                      id="invite-email"
                      type="email"
                      autoComplete="email"
                      required
                      maxLength={254}
                      placeholder="you@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <div className="invite-field">
                    <label htmlFor="invite-name">
                      Your name <span className="invite-req">*</span>
                    </label>
                    <input
                      id="invite-name"
                      type="text"
                      autoComplete="name"
                      required
                      maxLength={200}
                      placeholder="Alex Taylor"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <div className="invite-field">
                    <label htmlFor="invite-company">Company or team</label>
                    <input
                      id="invite-company"
                      type="text"
                      autoComplete="organization"
                      maxLength={200}
                      placeholder="Acme Capital"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                    />
                  </div>

                  <div className="invite-field">
                    <label htmlFor="invite-role">Role</label>
                    <input
                      id="invite-role"
                      type="text"
                      autoComplete="organization-title"
                      maxLength={200}
                      placeholder="Head of Compliance, Founder..."
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="invite-pane">
                <div className="invite-pane-head">
                  <h2 ref={stepHeadingRef} tabIndex={-1} className="invite-step-heading">
                    What are you looking to use Opie for?
                  </h2>
                  <p>Pick at least one — this helps us tailor your workspace.</p>
                </div>

                <div className="invite-choices" role="group" aria-label="Use cases">
                  {USE_CASE_OPTIONS.map((option) => {
                    const selected = useCases.includes(option.value);
                    return (
                      <button
                        key={option.value}
                        type="button"
                        aria-pressed={selected}
                        className={`invite-choice${selected ? ' is-selected' : ''}`}
                        onClick={() => toggleUseCase(option.value)}
                      >
                        <span className="invite-choice-title">{option.value}</span>
                        <span className="invite-choice-desc">{option.desc}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="invite-field invite-field-full" style={{ marginTop: 22 }}>
                  <label htmlFor="invite-notes">
                    Anything specific you want to automate or replace? <span className="invite-opt">(optional)</span>
                  </label>
                  <textarea
                    id="invite-notes"
                    rows={3}
                    maxLength={2000}
                    placeholder="e.g. Monthly compliance packs, reviewing investor KYC folders, tracking regulatory obligations..."
                    value={useCaseNotes}
                    onChange={(e) => setUseCaseNotes(e.target.value)}
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="invite-pane">
                <div className="invite-pane-head">
                  <h2 ref={stepHeadingRef} tabIndex={-1} className="invite-step-heading">
                    Pricing &amp; rollout
                  </h2>
                  <p>Helps us shape plans and plan regional availability.</p>
                </div>

                <fieldset className="invite-fieldset">
                  <legend>
                    If Opie saved your team hours every week, what would you expect to pay?{' '}
                    <span className="invite-req">*</span>
                  </legend>
                  <div className="invite-wtp-grid">
                    {WTP_OPTIONS.map((option) => {
                      const selected = willingnessToPay === option.value;
                      return (
                        <label
                          key={option.value}
                          className={`invite-wtp${selected ? ' is-selected' : ''}`}
                        >
                          <input
                            type="radio"
                            name="willingness_to_pay"
                            value={option.value}
                            checked={selected}
                            onChange={() => setWillingnessToPay(option.value)}
                          />
                          <span className="invite-wtp-label">{option.label}</span>
                          <span className="invite-wtp-hint">{option.hint}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="invite-grid" style={{ marginTop: 22 }}>
                  <div className="invite-field invite-field-full">
                    <label htmlFor="invite-region">
                      Where are you based? <span className="invite-opt">(optional)</span>
                    </label>
                    <select
                      id="invite-region"
                      value={regionChoice}
                      onChange={(e) => setRegionChoice(e.target.value)}
                    >
                      <option value="">Select a region...</option>
                      {REGION_OPTIONS.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>

                  {regionChoice === 'Other' && (
                    <div className="invite-field invite-field-full">
                      <label htmlFor="invite-custom-region">Country or region</label>
                      <input
                        id="invite-custom-region"
                        type="text"
                        maxLength={120}
                        placeholder="e.g. Japan, UAE, Switzerland"
                        value={customRegion}
                        onChange={(e) => setCustomRegion(e.target.value)}
                      />
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="invite-actions">
              {step > 1 ? (
                <button type="button" className="invite-btn-ghost" onClick={handleBack} disabled={submitting}>
                  &lsaquo; Back
                </button>
              ) : (
                <span className="invite-privacy-note">
                  By requesting an invite you agree to our <Link to="/privacy">Privacy policy</Link>.
                </span>
              )}

              {step < 3 ? (
                <button type="submit" className="btn-teal">
                  Continue <span className="chevron">&rsaquo;</span>
                </button>
              ) : (
                <button type="submit" className="btn-teal" disabled={submitting}>
                  {submitting ? 'Submitting...' : (
                    <>
                      Request an Invite <span className="chevron">&rsaquo;</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
