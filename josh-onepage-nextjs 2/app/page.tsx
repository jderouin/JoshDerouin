import './globals.css'

export default function Page() {
  return (
    <div className="wrap">
      <header>
        <div className="brand">Josh Derouin</div>
        <nav>
          <a href="#work">Work</a>
          <a href="#ideas">Ideas</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero">
        <div>
          <h1 className="title">Resourceful operator for brand, performance, and analytics.</h1>
          <p className="subtitle">I build systems that turn signals into growth: smarter acquisition, higher LTV, and clear attribution.</p>
          <div className="cta-row">
            <a className="btn" href="https://substack.com/@YOUR_SUBSTACK" target="_blank" rel="noopener">Read & Subscribe on Substack</a>
            <a className="btn secondary" href="#contact">Work with me</a>
          </div>
          <div style={{marginTop:12}}>
            <span className="pill">No fluff. Playbooks, experiments, lessons learned.</span>
          </div>
        </div>
        <div style={{display:'flex',justifyContent:'center'}}>
          <div className="avatar" aria-hidden="true"></div>
        </div>
      </section>

      <section id="work" className="section">
        <div className="grid">
          <div className="card">
            <h2>Industrial E‑commerce</h2>
            <ul className="list">
              <li>Pricing tiers, quotes, net terms</li>
              <li>SKU ops: catalog, search, PDPs</li>
              <li>Attribution & dashboards</li>
            </ul>
          </div>
          <div className="card">
            <h2>Agency & Growth</h2>
            <ul className="list">
              <li>Paid search & social systems</li>
              <li>Creative testing → learning loop</li>
              <li>Data pipelines in Snowflake/DBT</li>
            </ul>
          </div>
          <div className="card">
            <h2>Playbooks & Tools</h2>
            <ul className="list">
              <li>Offer architecture</li>
              <li>Landing page frameworks</li>
              <li>Reporting that changes decisions</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="ideas" className="section">
        <div className="card">
          <h2>Ideas</h2>
          <p className="subtitle">Short notes and links I’m collecting. Longer essays live on Substack.</p>
          <div className="kpis">
            <div className="kpi card">
              <h3 style={{margin:0, marginBottom:6}}>Latest essay</h3>
              <p style={{margin:0}}><a href="https://substack.com/@YOUR_SUBSTACK" target="_blank" rel="noopener">Open on Substack →</a></p>
            </div>
            <div className="kpi card">
              <h3 style={{margin:0, marginBottom:6}}>Popular</h3>
              <p style={{margin:0}}><a href="https://substack.com/@YOUR_SUBSTACK" target="_blank" rel="noopener">A practical analytics roadmap</a></p>
            </div>
            <div className="kpi card">
              <h3 style={{margin:0, marginBottom:6}}>Newsletter</h3>
              <p style={{margin:0}}>1–2×/month, frameworks you can ship next week.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="card">
          <h2>About</h2>
          <p className="subtitle">15+ years building and scaling data‑driven products and growth programs for SaaS, tourism, higher‑ed, and industrial brands.</p>
          <ul className="list">
            <li>Trusted by founders & CMOs in high‑stakes settings</li>
            <li>Bridge between data science, product, and GTM</li>
            <li>Obsessed with clear, useful measurement</li>
          </ul>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="card">
          <h2>Contact</h2>
          <p className="subtitle">Advisory, short sprints, or fractional leadership.</p>
          <p>Email: <a href="mailto:you@yourdomain.com">you@yourdomain.com</a> · <a href="https://www.linkedin.com/in/YOUR_HANDLE" target="_blank" rel="noopener">LinkedIn</a> · <a href="https://x.com/YOUR_HANDLE" target="_blank" rel="noopener">X</a></p>
        </div>
      </section>

      <footer>
        <div>© {new Date().getFullYear()} Josh Derouin</div>
        <div>Built with Next.js · Deployed on Vercel</div>
      </footer>
    </div>
  )
}
