import './index.css';

function App() {
  return (
    <>
      <nav className="navbar">
        <div className="container">
          <a href="#" className="nav-brand" aria-label="Back to top">
            <span className="brand-mark">SK</span>
            <span><strong>Dr. Muhammad Suleman Khan</strong><small>Digital &amp; IT Strategy</small></span>
          </a>
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#experience">Experience</a></li>
            <li><a href="#expertise">Expertise</a></li>
            <li><a href="#education">Education</a></li>
          </ul>
          <a href="#contact" className="nav-contact">Let&apos;s connect</a>
        </div>
      </nav>

      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-content">
            <p className="eyebrow">Digital Transformation &amp; IT Strategy</p>
            <h1>Turning technology<br /><em>into enterprise value.</em></h1>
            <p className="hero-subtitle">
              A senior technology leader with 15+ years of experience shaping IT operating models,
              enterprise strategy, and large-scale digital transformation across global organizations.
            </p>
            <div className="hero-cta">
              <a href="#experience" className="btn btn-primary">Explore my experience</a>
              <a href="https://www.linkedin.com/in/dr-muhammad-suleman-khan-16256314/" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">View LinkedIn <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div className="hero-metrics" aria-label="Professional highlights">
            <div><strong>15+</strong><span>Years of experience</span></div>
            <div><strong>3+</strong><span>Global industries</span></div>
            <div><strong>PhD</strong><span>Information Systems</span></div>
          </div>
        </div>
      </section>

      <section id="about" className="about">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow dark">Profile</p>
            <h2>Executive perspective.<br />Research-driven insight.</h2>
          </div>
          <div className="profile-grid">
            <div className="about-text">
              <p>I work at the intersection of digital transformation, organization design, and enterprise technology. For more than 15 years, I have helped leaders translate technology ambition into executable strategy and measurable business outcomes.</p>
              <p>My experience spans consulting, Microsoft, Yara, Neptune Energy, and Equinor, with work across energy, chemicals, technology, and public-sector environments. Today, my research at the University of Geneva and Tampere University examines how established organizations renew their IT operating models to execute digital strategy.</p>
            </div>
            <aside className="profile-aside">
              <p className="aside-label">Leadership focus</p>
              <ul>
                <li>IT operating model renewal</li>
                <li>Digital &amp; AI transformation</li>
                <li>Enterprise architecture</li>
                <li>Strategy execution &amp; governance</li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section id="experience" className="experience">
        <div className="container">
          <div className="section-heading split">
            <div><p className="eyebrow dark">Selected experience</p><h2>A career built across<br />technology and industry.</h2></div>
            <p>From enterprise consulting to global technology and industrial organizations.</p>
          </div>
          <div className="timeline">
            <article className="timeline-item featured">
              <div className="timeline-date">2023 — Present</div>
              <div className="timeline-main"><h3>Industrial Researcher</h3><p className="timeline-company">University of Geneva</p><p>Joint PhD (Double Degree) with Tampere University, investigating how established organizations reinvent their IT operating models to execute digital strategy.</p></div>
            </article>
            <article className="timeline-item">
              <div className="timeline-date">2022 — 2023</div>
              <div className="timeline-main"><h3>Senior Manager Consulting</h3><p className="timeline-company">Sopra Steria</p><p>Led digital transformation and IT strategy engagements for complex enterprise clients.</p></div>
            </article>
            <article className="timeline-item">
              <div className="timeline-date">2019 — 2022</div>
              <div className="timeline-main"><h3>Senior IT Manager</h3><p className="timeline-company">Microsoft</p><p>Directed IT operations and digital initiatives within a global technology organization.</p></div>
            </article>
            <article className="timeline-item">
              <div className="timeline-date">2015 — 2019</div>
              <div className="timeline-main"><h3>IT Process Coordinator</h3><p className="timeline-company">Yara International</p><p>Advanced service management and operational effectiveness for a global chemicals company.</p></div>
            </article>
            <article className="timeline-item">
              <div className="timeline-date">2011 — 2015</div>
              <div className="timeline-main"><h3>IT Service Management Consultant</h3><p className="timeline-company">Neptune Energy · Bouvet</p><p>Delivered IT service management programs for the energy sector.</p></div>
            </article>
          </div>
        </div>
      </section>

      <section id="expertise" className="expertise">
        <div className="container">
          <div className="section-heading center"><p className="eyebrow dark">Capabilities</p><h2>Expertise for complex change.</h2></div>
          <div className="expertise-grid">
            <article className="expertise-card"><span>01</span><h3>IT Operating Model</h3><p>Designing accountable structures, decision rights, and capabilities aligned to business strategy.</p></article>
            <article className="expertise-card"><span>02</span><h3>Digital Transformation</h3><p>Turning multi-year technology ambitions into focused, governed transformation portfolios.</p></article>
            <article className="expertise-card"><span>03</span><h3>Enterprise Architecture</h3><p>Modernizing legacy landscapes and creating scalable, resilient technology foundations.</p></article>
            <article className="expertise-card"><span>04</span><h3>AI &amp; Digital Strategy</h3><p>Connecting emerging technology opportunities to practical operating models and value cases.</p></article>
            <article className="expertise-card"><span>05</span><h3>IT Governance</h3><p>Establishing service management, governance, risk, and performance disciplines at scale.</p></article>
            <article className="expertise-card"><span>06</span><h3>Research &amp; Advisory</h3><p>Bringing academic rigor and evidence-based insight to executive decisions and transformation.</p></article>
          </div>
        </div>
      </section>

      <section id="education" className="education">
        <div className="container">
          <div className="section-heading split">
            <div><p className="eyebrow dark">Education &amp; research</p><h2>Built on rigorous<br />academic foundations.</h2></div>
            <a href="https://trepo.tuni.fi/handle/10024/236252" target="_blank" rel="noopener noreferrer" className="text-link">Explore the PhD thesis <span aria-hidden="true">↗</span></a>
          </div>
          <div className="education-grid">
            <article><span>2017 — 2026</span><h3>Doctorat en Systèmes d&apos;Information</h3><p>University of Geneva</p></article>
            <article><span>2017 — 2025</span><h3>Doctor of Philosophy</h3><p>Tampere University</p></article>
            <article><span>2008 — 2010</span><h3>Master of Science</h3><p>University of Bergen</p></article>
            <article><span>2019 / 2020</span><h3>Visiting Research</h3><p>University of Cambridge · ETH Zürich</p></article>
          </div>
        </div>
      </section>

      <section id="articles" className="article-section">
        <div className="container">
          <article className="featured-article">
            <div><p className="eyebrow">Featured research</p><h2>IT operating model renewal for digital transformation</h2></div>
            <div><p>Research into why digital initiatives stall—and how established organizations redesign structures, decision rights, and capabilities to execute strategy at pace.</p><a href="https://trepo.tuni.fi/handle/10024/236252" target="_blank" rel="noopener noreferrer" className="article-link">Read the research <span aria-hidden="true">→</span></a></div>
          </article>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="container contact-grid">
          <div><p className="eyebrow">Start a conversation</p><h2>Let&apos;s shape the next<br />chapter of transformation.</h2></div>
          <div className="contact-links">
            <a href="https://www.linkedin.com/in/dr-muhammad-suleman-khan-16256314/" target="_blank" rel="noopener noreferrer"><span>LinkedIn</span><b aria-hidden="true">↗</b></a>
            <a href="https://trepo.tuni.fi/handle/10024/236252" target="_blank" rel="noopener noreferrer"><span>PhD thesis</span><b aria-hidden="true">↗</b></a>
            <a href="https://www.unige.ch/" target="_blank" rel="noopener noreferrer"><span>University of Geneva</span><b aria-hidden="true">↗</b></a>
          </div>
        </div>
      </section>

      <footer className="footer"><div className="container"><p>© {new Date().getFullYear()} Dr. Muhammad Suleman Khan</p><p>Norway · Europe</p></div></footer>
    </>
  );
}

export default App;
