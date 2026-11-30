import PageShell from '@/components/layout/PageShell';
import '@/app/site-pages.css';
import '@/app/about/about-page.css';
import Link from 'next/link';

export const metadata = {
  title: 'About BossCode | ERP, POS & Business Software Agency',
  description:
    'BossCode is a small software agency in Karachi building ERP, POS and business management systems for desktop, web and mobile, solving one business problem at a time.',
};

const WHATSAPP = 'https://wa.me/923197542768';

const receipt = [
  ['Stock counted by hand', 'Live inventory'],
  ['Sales in 3 notebooks', 'One POS'],
  ['Reports take days', 'Dashboards'],
  ['Branches out of sync', 'One system'],
  ['Repetitive paperwork', 'AI automation'],
];

const builds = [
  {
    title: 'ERP systems',
    text: 'Inventory, purchasing, accounting, HR and reporting in one place, so every department works from the same numbers.',
  },
  {
    title: 'POS systems',
    text: 'Fast, reliable checkout for shops, restaurants and multi-branch retail, with stock and sales updating as you sell.',
  },
  {
    title: 'Management tools',
    text: 'Custom systems for what spreadsheets can’t handle: scheduling, tracking, approvals, clients and more.',
  },
];

const platforms = ['Desktop software', 'Web apps', 'Mobile apps', 'AI features'];

const steps = [
  ['We listen first', 'We learn how your business runs day to day and where it hurts before we suggest anything.'],
  ['We define the fix', 'A clear plan in plain language: what we’ll build, what it costs and how long it takes.'],
  ['We build and show', 'You see working software early and often, and your feedback shapes it as we go.'],
  ['We stay with you', 'We train your staff, launch, and keep improving the system as your business grows.'],
];

const values = [
  ['Problems before products', 'We won’t sell you features you don’t need. If a simpler solution works, we’ll say so.'],
  ['Plain language', 'No jargon walls. You’ll always understand what we’re building and why.'],
  ['Built to last', 'Clean, maintainable systems that keep working as your team and customers grow.'],
  ['Practical AI', 'We add AI only where it saves real time, like forecasting, automation and smarter reports.'],
];

export default function AboutPage() {
  return (
    <PageShell>
      {/* 1. Hero */}
      <section className="ab-hero">
        <div className="ab-container ab-hero-grid">
          <div className="ab-hero-copy">
            <h1>
              We fix business problems <span className="ab-mark">with software</span> that fits.
            </h1>
            <p className="ab-lead">
              BossCode is a small agency that builds ERP, POS and business management systems. We
              start with how your business actually runs, then build the tool that makes it run
              better.
            </p>
            <div className="ab-actions">
              <Link className="ab-btn ab-btn-primary" href="/contact">
                Tell us your problem
              </Link>
              <a className="ab-btn ab-btn-ghost" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <aside className="ab-receipt" aria-label="Examples of problems we solve">
            <h2>PROBLEM / SOLVED</h2>
            {receipt.map(([problem, fix]) => (
              <div className="ab-receipt-row" key={problem}>
                <span>{problem}</span>
                <strong>{fix}</strong>
              </div>
            ))}
            <p className="ab-receipt-total">THANK YOU. NEXT PROBLEM?</p>
          </aside>
        </div>
      </section>

      {/* 2. Story */}
      <section className="ab-section ab-section-line">
        <div className="ab-container ab-two">
          <h2 className="ab-h2">Small team. Direct line. Real fixes.</h2>
          <div className="ab-prose">
            <p>
              Most software is built for an average business that doesn’t exist. Yours has its own
              way of selling, counting, billing and reporting, and off-the-shelf tools make you bend
              around them.
            </p>
            <p>
              BossCode was started to do the opposite. We’re four people covering software
              development, engineering, AI and business, which means the person who understands your
              problem is in the same room as the people who build the answer. No account managers, no
              hand-offs, no layers.
            </p>
            <p>
              We stay small on purpose. It keeps us fast, honest and focused on one thing: solving
              the problem in front of us.
            </p>
          </div>
        </div>
      </section>

      {/* 3. What we build */}
      <section className="ab-section ab-section-tint">
        <div className="ab-container">
          <h2 className="ab-h2">What we build</h2>
          <p className="ab-sub">Software that runs the daily work of a business, built around how you operate.</p>
          <div className="ab-grid-3">
            {builds.map((b) => (
              <article className="ab-card" key={b.title}>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </article>
            ))}
          </div>
          <ul className="ab-pills" aria-label="Platforms we build for">
            {platforms.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. How we work */}
      <section className="ab-section">
        <div className="ab-container">
          <h2 className="ab-h2">How we work</h2>
          <ol className="ab-steps">
            {steps.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. What to expect */}
      <section className="ab-section ab-dark">
        <div className="ab-container">
          <h2 className="ab-h2">What you can expect from us</h2>
          <div className="ab-grid-2">
            {values.map(([title, text]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA */}
      <section className="ab-cta-section">
        <div className="ab-container">
          <div className="ab-cta">
            <h2 className="ab-h2">Got a process that’s slowing you down?</h2>
            <p>
              Tell us how your business works and where it gets stuck. We’ll reply with honest
              thoughts on how software can help, even if the answer is “you don’t need us yet.”
            </p>
            <div className="ab-actions">
              <Link className="ab-btn ab-btn-light" href="/contact">
                Start a conversation
              </Link>
              <a className="ab-btn ab-btn-outline-light" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                Message on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}