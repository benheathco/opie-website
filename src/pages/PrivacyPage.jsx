const PRIVACY_EMAIL = 'privacy@opie.sh';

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
          <p className="feature-sub">Last updated 29 November 2026</p>
        </div>
      </section>

      <section className="section legal-body">
        <p>
          Opie (&ldquo;we&rdquo;, &ldquo;us&rdquo;) provides the Opie compliance operations platform and
          this website. This policy explains how we handle personal information around the world. The
          regional information near the end adds details for the European Union and United Kingdom,
          Australia and Hong Kong.
        </p>

        <h2>Our role</h2>
        <ul>
          <li>
            <strong>Opie as controller:</strong> we decide how and why personal information is used
            for people who visit our website, join our waitlist, contact us or hold an Opie account.
          </li>
          <li>
            <strong>Opie as processor:</strong> when our customers put information about other
            people into Opie, such as a fund manager&rsquo;s investors or a law firm&rsquo;s clients,
            we handle it on our customer&rsquo;s behalf and follow their instructions.
          </li>
        </ul>
        <p>
          If our customer holds your information, please contact them first. If you contact us, we will
          direct your request to them or help them respond.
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

        <h2>How we use information and why</h2>
        <ul>
          <li>
            <strong>To provide Opie under our contract with you or your organisation:</strong> running
            your account, AI features, workflows and integrations, and the audit trail regulated teams
            rely on.
          </li>
          <li>
            <strong>For our legitimate interests:</strong> keeping Opie secure, detecting unusual
            activity such as a sign-in from a new device, fixing errors, improving the product, and
            telling business contacts about Opie.
          </li>
          <li>
            <strong>With your consent:</strong> sending marketing where the law requires consent. You
            can withdraw consent or unsubscribe at any time.
          </li>
          <li>
            <strong>To meet legal obligations:</strong> including tax, accounting and record-keeping
            laws, and lawful requests from authorities.
          </li>
        </ul>

        <h2>How AI features use information</h2>
        <p>
          When you use an AI feature, the relevant parts of your prompts, documents and records are
          sent to AI model providers to generate answers, extract information and create search
          indexes. AI output can be wrong, so it should be reviewed by a person before you rely on it.
        </p>
        <p>
          We do not make decisions about you that have legal or similarly significant effects based
          solely on automated processing. Where our customers use Opie to assess people, for example
          to score risk, the customer makes the decision and is responsible for reviewing it.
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

        <h2>International transfers</h2>
        <p>
          We store platform data primarily in Google Cloud&rsquo;s Sydney region in Australia. Our
          providers also process information in other countries, including the United States, Singapore
          and the European Union, and content sent to AI providers may be processed in any of these.
          Wherever information goes, we require providers to protect it. When we transfer information
          out of the European Economic Area or the United Kingdom, we rely on an approved safeguard,
          such as the European Commission&rsquo;s Standard Contractual Clauses.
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
          information. No system is completely secure. If a data breach affects your information, we
          will notify you and the relevant regulators where the law requires it.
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

        <h2>Your rights</h2>
        <p>Depending on where you live, you can ask us to:</p>
        <ul>
          <li>give you a copy of the personal information we hold about you;</li>
          <li>correct information that is wrong or incomplete;</li>
          <li>delete your information;</li>
          <li>restrict or object to how we use it, including for direct marketing;</li>
          <li>send your information to you or another organisation in a portable format; and</li>
          <li>withdraw consent you have given us.</li>
        </ul>
        <p>
          To make a request, email <Email />. We will need to verify your identity, and we will respond
          within 30 days. We may be unable to delete information we are legally required to keep, and
          we will tell you if that applies. You will not be treated differently for using these rights.
        </p>

        <h2>Children</h2>
        <p>
          Opie is a service for businesses and is not intended for anyone under 18. We do not knowingly
          collect personal information from children.
        </p>

        <h2>Regional information</h2>

        <h3>European Union and United Kingdom</h3>
        <p>
          If you are in the European Economic Area or the United Kingdom, the General Data Protection
          Regulation or the UK GDPR applies to our handling of your information. The legal bases we rely
          on are set out in &ldquo;How we use information and why&rdquo;. You can complain to the data
          protection authority where you live or work. In the United Kingdom, that is the
          Information Commissioner&rsquo;s Office.
        </p>

        <h3>Australia</h3>
        <p>
          We handle personal information in line with the Privacy Act 1988 (Cth) and the Australian
          Privacy Principles. If a data breach is likely to cause serious harm, we will notify affected
          individuals and the Office of the Australian Information Commissioner under the Notifiable
          Data Breaches scheme. You can complain to the OAIC at{' '}
          <a href="https://www.oaic.gov.au">oaic.gov.au</a>.
        </p>

        <h3>Hong Kong</h3>
        <p>
          We handle personal data in line with the Personal Data (Privacy) Ordinance (Cap. 486) and its
          Data Protection Principles. We will only use your personal data for direct marketing with
          your consent, and you can opt out at any time. You can complain to the Office of the Privacy
          Commissioner for Personal Data at <a href="https://www.pcpd.org.hk">pcpd.org.hk</a>.
        </p>

        <h3>United States</h3>
        <p>
          We do not sell personal information or share it for cross-context behavioural advertising.
          This website does not track you across other sites, so it treats browsers the same whether
          or not they send Do Not Track or Global Privacy Control signals. Depending on your state, you
          may have the rights described in &ldquo;Your rights&rdquo;. To use them, email <Email />.
        </p>

        <h2>Complaints</h2>
        <p>
          If you are concerned about how we have handled your information, email <Email /> and we will
          respond within 30 days. You can also contact the regulator for your region, listed above.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          We may update this policy from time to time. We will post changes on this page and update the
          date at the top.
        </p>

        <h2>Contact us</h2>
        <p>
          Opie<br />
          <Email />
        </p>
      </section>
    </>
  );
}
