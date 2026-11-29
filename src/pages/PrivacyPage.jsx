const PRIVACY_EMAIL = 'privacy@benheath.com.au';

function Email() {
  return <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>;
}

export default function PrivacyPage() {
  return (
    <>
      <section className="feature-hero-section customers-hero">
        <div className="customers-hero-inner">
          <span className="eyebrow">Legal</span>
          <h1 className="feature-title">Privacy policy</h1>
          <p className="feature-sub">Last updated 9 November 2026</p>
        </div>
      </section>

      <section className="section legal-body">
        <p>
          Ben Heath Pty Ltd (&ldquo;Opie&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) provides the Opie
          compliance operations platform and this website. This policy explains how we handle personal
          information under the Privacy Act 1988 (Cth) and the Australian Privacy Principles.
        </p>

        <h2>Who this policy covers</h2>
        <ul>
          <li>People who visit our website, join our waitlist or contact us.</li>
          <li>People who use Opie through their own account or their organisation&rsquo;s account.</li>
          <li>
            Individuals whose information our customers put into Opie, such as a fund manager&rsquo;s
            investors or a law firm&rsquo;s clients.
          </li>
        </ul>
        <p>
          For that last group, we handle the information on behalf of our customer, who decides what is
          collected and why. If you are one of those individuals, please contact the organisation that
          collected your information first. If you contact us, we will direct your request to them or
          help them respond.
        </p>

        <h2>Information we collect</h2>
        <ul>
          <li>
            <strong>Enquiries and waitlist:</strong> your email address, and anything else you give us
            in a form or message.
          </li>
          <li>
            <strong>Account details:</strong> your name, email address, profile picture, team and role,
            and sign-in details, including from Google, Microsoft or your organisation&rsquo;s
            single sign-on provider.
          </li>
          <li>
            <strong>Content you add:</strong> documents, messages to our AI agents, notes, tasks,
            workflows and the outputs they produce.
          </li>
          <li>
            <strong>Compliance records our customers manage:</strong> identification and contact
            details, ownership and control information, bank account details, politically exposed
            person and other screening results, and information about source of funds and wealth.
          </li>
          <li>
            <strong>Connected services:</strong> information from services you choose to connect, such
            as Slack, Microsoft Outlook or Zoom, within the permissions you approve.
          </li>
          <li>
            <strong>Billing details:</strong> subscription and payment records. Stripe processes
            payments, and we do not store full card numbers.
          </li>
          <li>
            <strong>Usage and device information:</strong> IP address, browser and device details,
            sign-in activity, audit logs of actions in the platform, and error reports.
          </li>
        </ul>
        <p>
          We do not ask for sensitive information about you directly, but documents and records added
          to Opie may contain it. You can browse this website without telling us who you are. We need
          to identify you to give you an account.
        </p>

        <h2>How we use information</h2>
        <ul>
          <li>To provide, secure, support and improve Opie.</li>
          <li>To run the AI features, workflows and integrations you or your organisation use.</li>
          <li>To create the audit trail that regulated teams rely on.</li>
          <li>To detect unusual activity, such as a sign-in from a new device, and alert you to it.</li>
          <li>To manage billing and send service messages.</li>
          <li>To respond to enquiries and send product updates, which you can unsubscribe from at any time.</li>
          <li>To meet our legal obligations and enforce our agreements.</li>
        </ul>

        <h2>How AI features use information</h2>
        <p>
          When you use an AI feature, the relevant parts of your prompts, documents and records are
          sent to AI model providers to generate answers, extract information and create search
          indexes. AI output can be wrong, so it should be reviewed by a person before you rely on it.
        </p>

        <h2>Who we share information with</h2>
        <p>
          We do not sell personal information. Depending on the features in use, we share it with
          service providers who help us run Opie:
        </p>
        <ul>
          <li><strong>Hosting and storage:</strong> Google Cloud.</li>
          <li><strong>AI model and search providers:</strong> Google (Vertex AI), OpenAI, Anthropic, Voyage AI and Tavily.</li>
          <li><strong>Payments:</strong> Stripe.</li>
          <li><strong>Email and marketing:</strong> Mailgun and Mailchimp.</li>
          <li><strong>Forms and support:</strong> Typeform and Crisp.</li>
          <li><strong>Security and monitoring:</strong> Cloudflare Turnstile and Sentry. Sentry may capture session replays to help us diagnose errors.</li>
          <li><strong>Website delivery:</strong> our website hosting provider and Google Fonts.</li>
        </ul>
        <p>
          We also share information with the people in your organisation who have access to your
          workspace, with services you connect, with professional advisers, where the law requires it,
          and as part of a sale or restructure of our business.
        </p>

        <h2>Overseas disclosure</h2>
        <p>
          We store platform data primarily in Google Cloud&rsquo;s Sydney region. Some of our providers
          process information outside Australia, including in the United States, Singapore and the
          European Union. In particular, content sent to AI providers may be processed overseas. We
          choose providers with care and take reasonable steps to ensure they protect personal
          information.
        </p>

        <h2>Cookies</h2>
        <p>
          This website does not use analytics or advertising cookies. It loads fonts from Google, which
          receives your IP address when your browser requests them. The Opie platform uses cookies that
          keep you signed in, protect against forged requests and recognise your device for security.
        </p>

        <h2>Security</h2>
        <p>
          We use access controls, encryption in transit and at rest, and audit logging to protect
          information. No system is completely secure. If a data breach is likely to cause serious
          harm, we will notify affected individuals and the Office of the Australian Information
          Commissioner as the Notifiable Data Breaches scheme requires.
        </p>

        <h2>How long we keep information</h2>
        <ul>
          <li><strong>Deleted files:</strong> kept in Trash for 30 days and then permanently deleted, unless subject to a legal hold.</li>
          <li><strong>Deletion records:</strong> kept for 1 year.</li>
          <li><strong>Recognised devices:</strong> removed after 1 year without use.</li>
          <li>
            <strong>AI workflow history:</strong> kept for 90 days in active systems, then archived for
            up to 7 years for audit and legal purposes. This history can include what was asked of an
            agent and what it returned.
          </li>
          <li><strong>Compliance records:</strong> generally kept for 7 years, or as our customer&rsquo;s legal obligations require.</li>
          <li><strong>Account information:</strong> kept while your account is active and afterwards for as long as we need it for legal, accounting or security reasons.</li>
        </ul>

        <h2>Your choices and rights</h2>
        <p>
          You can ask to access or correct the personal information we hold about you, or ask us to
          delete it. To do this, email <Email />. We will need to verify your identity and aim to
          respond within 30 days. We may be unable to delete information we are legally required to
          keep, and we will tell you if that applies. Depending on where you live, you may have other
          rights under local law.
        </p>

        <h2>Complaints</h2>
        <p>
          If you are concerned about how we have handled your information, email <Email /> and we will
          respond within 30 days. If you are not satisfied, you can complain to the Office of the
          Australian Information Commissioner at <a href="https://www.oaic.gov.au">oaic.gov.au</a>.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          We may update this policy from time to time. We will post changes on this page and update the
          date at the top.
        </p>

        <h2>Contact us</h2>
        <p>
          Ben Heath Pty Ltd<br />
          <Email />
        </p>
      </section>
    </>
  );
}
