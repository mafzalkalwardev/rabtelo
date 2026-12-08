import Link from "next/link";

function BrandMark() {
  return (
    <span className="rabtelo-mark" aria-hidden="true">
      <svg viewBox="0 0 36 36" fill="none">
        <path d="M8 10.5h5.5a4 4 0 0 1 0 8H8v7" />
        <path d="M8 14.5h8a6 6 0 0 1 0 12h-2" />
        <path d="M23 10v17M23 18.5h5" />
        <circle cx="28.5" cy="10.5" r="2" />
      </svg>
    </span>
  );
}

export default function HomePage() {
  return (
    <main className="landing-page">
      <header className="landing-nav">
        <Link className="landing-brand" href="/" aria-label="Rabtelo home">
          <BrandMark />
          <span>rabtelo</span>
        </Link>
        <nav aria-label="Main navigation">
          <a href="#how-it-works">How it works</a>
          <a href="#built-for-teams">For your team</a>
          <Link className="landing-nav-login" href="/login">Sign in <span aria-hidden="true">↗</span></Link>
        </nav>
      </header>

      <section className="landing-hero">
        <div className="landing-hero-copy">
          <p className="landing-kicker"><span /> CALLING DESK FOR ECOMMERCE TEAMS</p>
          <h1>Every customer call, <em>with its context.</em></h1>
          <p className="landing-lead">
            Rabtelo brings your team, GSM lines, customer records, and call outcomes into one clear workspace.
            Your people make the calls. Your desk keeps the details together.
          </p>
          <div className="landing-actions">
            <Link className="landing-primary" href="/login">Open your desk <span aria-hidden="true">→</span></Link>
            <a className="landing-secondary" href="#how-it-works">See how it works</a>
          </div>
          <div className="landing-proofline">
            <span className="proof-icon" aria-hidden="true">✓</span>
            Built around your team’s real SIM lines and customer records
          </div>
        </div>

        <div className="landing-preview-wrap" role="img" aria-label="Illustrative preview of the Rabtelo calling desk">
          <div className="landing-orbit orbit-one" />
          <div className="landing-orbit orbit-two" />
          <div className="landing-preview">
            <div className="preview-topbar">
              <div className="preview-brand"><BrandMark /><span>rabtelo <small>CALLING DESK</small></span></div>
              <span className="preview-status"><i /> TEAM WORKSPACE</span>
            </div>
            <div className="preview-body">
              <aside className="preview-rail" aria-hidden="true">
                <span className="preview-rail-title">YOUR LINES</span>
                <div className="preview-line preview-line-active"><i /><span>Assigned line</span><b>SIM</b></div>
                <div className="preview-line"><i /><span>Team line</span><b>SIM</b></div>
                <div className="preview-line"><i /><span>Team line</span><b>SIM</b></div>
                <div className="preview-line preview-line-muted"><i /><span>More lines</span><b>+</b></div>
              </aside>
              <div className="preview-workspace">
                <div className="preview-workspace-head"><div><span>CALL WORKSPACE</span><strong>Stay with the conversation</strong></div><span className="preview-live">CALL DESK</span></div>
                <div className="preview-call-card">
                  <div className="preview-avatar" aria-hidden="true">R</div>
                  <div><span>CALL AND CUSTOMER CONTEXT</span><strong>One view for the conversation</strong><small>Line, customer, and notes stay together.</small></div>
                  <span className="preview-arrow" aria-hidden="true">↗</span>
                </div>
                <div className="preview-record">
                  <div><span>CUSTOMER RECORD</span><strong>Customer context appears here</strong></div>
                  <div className="preview-record-chip">CRM</div>
                </div>
                <div className="preview-bottom"><span>Call outcome</span><span>Notes</span><span className="preview-bottom-action">Save call details</span></div>
              </div>
            </div>
            <div className="preview-caption"><span>INTERFACE PREVIEW</span><span>Illustrative · no customer data</span></div>
          </div>
          <div className="preview-float preview-float-top"><span className="float-pulse" /> Customer context, at hand</div>
          <div className="preview-float preview-float-bottom"><span>↗</span> A clear record after every call</div>
        </div>
      </section>

      <section className="landing-benefits" id="built-for-teams">
        <div className="landing-section-heading">
          <p className="landing-kicker">MADE FOR THE WAY YOUR TEAM WORKS</p>
          <h2>The call is only one part of the order.</h2>
          <p>Keep the customer, the line, and what happens next in view while your team works.</p>
        </div>
        <div className="landing-benefit-grid">
          <article className="landing-benefit">
            <span className="benefit-number">01</span>
            <div className="benefit-icon benefit-icon-lines" aria-hidden="true"><i /><i /><i /></div>
            <h3>Call through your GSM lines</h3>
            <p>Assign a real line to each team member and keep the selected SIM visible while calling.</p>
          </article>
          <article className="landing-benefit">
            <span className="benefit-number">02</span>
            <div className="benefit-icon benefit-icon-record" aria-hidden="true"><i /><i /><i /></div>
            <h3>See the customer in context</h3>
            <p>Keep names, cities, order references, and notes close to the call workspace.</p>
          </article>
          <article className="landing-benefit">
            <span className="benefit-number">03</span>
            <div className="benefit-icon benefit-icon-follow" aria-hidden="true">↗</div>
            <h3>Leave a useful next step</h3>
            <p>Save the outcome and call notes so follow-up does not depend on someone’s memory.</p>
          </article>
        </div>
      </section>

      <section className="landing-flow" id="how-it-works">
        <div className="flow-heading">
          <p className="landing-kicker">A SIMPLE, HUMAN FLOW</p>
          <h2>From hello to handled.</h2>
          <p>One familiar desk for the work before, during, and after a customer call.</p>
        </div>
        <div className="flow-steps">
          <article><span>01 <i>→</i></span><h3>Set up your real lines</h3><p>An admin adds team accounts, SIM numbers, assignments, and the phone connection.</p></article>
          <article><span>02 <i>→</i></span><h3>Talk to the customer</h3><p>The calling desk puts the number and customer record in the same working view.</p></article>
          <article><span>03</span><h3>Save what happened</h3><p>Record the result and the detail your team needs for the next step.</p></article>
        </div>
      </section>

      <section className="landing-cta">
        <div className="cta-mark"><BrandMark /></div>
        <div><p className="landing-kicker">YOUR TEAM’S CALLING DESK</p><h2>Keep the next call clear.</h2><p>Sign in to your Rabtelo workspace and get to work.</p></div>
        <Link className="landing-primary" href="/login">Sign in to Rabtelo <span aria-hidden="true">→</span></Link>
      </section>

      <footer className="landing-footer">
        <Link className="landing-brand" href="/"><BrandMark /><span>rabtelo</span></Link>
        <p>Calling desk and customer workspace for ecommerce teams.</p>
        <Link href="/login">Team sign in <span aria-hidden="true">↗</span></Link>
      </footer>
    </main>
  );
}
