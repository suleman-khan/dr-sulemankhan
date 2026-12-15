/* ============================================
   DR. MUHAMMAD SULEMAN KHAN - Executive Portfolio
   
   HOW TO UPDATE:
   1. Edit the content below (text, dates, companies)
   2. Push changes to GitHub
   3. GitHub Pages will auto-deploy
   
   Sections: Navigation, Hero, About, Experience, Education, Articles, Expertise, Contact
   ============================================ */

import './index.css';

function App() {
  return (
    <>
      {/* ============ NAVIGATION ============ */}
      <nav className="navbar">
        <div className="container">
          <a href="#" className="nav-brand">Dr. M. Suleman Khan</a>
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#experience">Experience</a></li>
            <li><a href="#education">Education</a></li>
            <li><a href="#articles">Articles</a></li>
            <li><a href="#expertise">Expertise</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* ============ HERO SECTION ============ */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <span className="hero-label">Digital Transformation Leader</span>
            <h1>Dr. Muhammad<br />Suleman Khan</h1>
            <p className="hero-subtitle">
              PhD researcher and senior executive bridging academic rigor with hands-on 
              delivery — helping organizations turn technology ambition into sustained business impact.
            </p>
            <div className="hero-tags">
              <span className="hero-tag">AI Operating Models</span>
              <span className="hero-tag">Digital Transformation</span>
              <span className="hero-tag">IT Strategy</span>
              <span className="hero-tag">Enterprise Architecture</span>
            </div>
            <div className="hero-cta">
              <a href="#contact" className="btn btn-primary">Get in Touch</a>
              <a href="https://www.linkedin.com/in/dr-muhammad-suleman-khan-16256314/" target="_blank" rel="noopener noreferrer" className="btn btn-outline">LinkedIn Profile</a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ ABOUT SECTION ============ */}
      <section id="about" className="about">
        <div className="container">
          <div className="section-header">
            <h2>About</h2>
          </div>
          <div className="about-content">
            <div className="about-text">
              <p>
                I work at the intersection of digital transformation, IT operating models, 
                organization design and enterprise architecture, helping large and complex 
                organizations turn technology ambition into sustained business impact.
              </p>
              <p>
                With 14+ years of experience across energy, chemicals, and technology, 
                I have led and advised organizations on enterprise systems transformation, 
                IT service management, digital governance, and operating model redesign. 
                My background spans global industrial firms and consulting environments, 
                where I've worked closely with CIOs, CTOs, and executive teams to modernize 
                legacy IT landscapes and scale digital capabilities.
              </p>
              <p>
                Alongside industry leadership roles, I am a PhD researcher in Information Systems, 
                specializing in IT operating model renewal for digital transformation. My research 
                bridges theory and practice, drawing on multi-case studies from capital-intensive 
                industries to explain why digital initiatives stall and how organizations can 
                redesign structures, decision rights, and capabilities to move faster.
              </p>
            </div>
            <div className="about-highlights">
              <div className="highlight-card">
                <h4>Experience</h4>
                <div className="number">14+</div>
                <div className="label">Years in Industry</div>
              </div>
              <div className="highlight-card">
                <h4>Industries</h4>
                <div className="number">3+</div>
                <div className="label">Energy, Chemicals, Tech</div>
              </div>
              <div className="highlight-card">
                <h4>Research</h4>
                <div className="number">PhD</div>
                <div className="label">Information Systems</div>
              </div>
              <div className="highlight-card">
                <h4>Location</h4>
                <div className="number">NO</div>
                <div className="label">Norway / Europe</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ EXPERIENCE SECTION ============ */}
      <section id="experience" className="experience">
        <div className="container">
          <div className="section-header">
            <h2>Career</h2>
            <p>A track record of leadership across global organizations</p>
          </div>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-date">2023 — Present</div>
              <div className="timeline-title">Industrial Researcher</div>
              <div className="timeline-company">University of Geneva</div>
              <div className="timeline-description">
                Joint PhD (Double Degree) from University of Geneva and Tampere University. 
                Investigating how non-born digital firms navigate Digital Transformation by 
                reinventing the IT Operating Model to execute Digital & IT Strategy.
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">2022 — 2023</div>
              <div className="timeline-title">Senior Manager Consulting</div>
              <div className="timeline-company">Sopra Steria</div>
              <div className="timeline-description">
                Senior consulting role leading digital transformation and IT strategy engagements 
                for enterprise clients.
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">2019 — 2022</div>
              <div className="timeline-title">Senior IT Manager</div>
              <div className="timeline-company">Microsoft</div>
              <div className="timeline-description">
                Led IT operations and digital initiatives within one of the world's leading 
                technology companies.
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">2015 — 2019</div>
              <div className="timeline-title">IT Process Coordinator</div>
              <div className="timeline-company">Yara International</div>
              <div className="timeline-description">
                Coordinated IT processes and service management for a global chemicals company, 
                driving operational efficiency.
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">2011 — 2015</div>
              <div className="timeline-title">IT Service Management Consultant</div>
              <div className="timeline-company">Neptune Energy (via Bouvet Consulting)</div>
              <div className="timeline-description">
                IT service management consulting for the energy sector, previously ENGIE/GDF Suez.
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">2011 — 2012</div>
              <div className="timeline-title">IT Consultant</div>
              <div className="timeline-company">Equinor (via Bouvet Consulting)</div>
              <div className="timeline-description">
                IT consulting engagement for Equinor (previously Statoil), a leading energy company.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ EDUCATION SECTION ============ */}
      <section id="education" className="education">
        <div className="container">
          <div className="section-header">
            <h2>Education</h2>
            <p>Academic foundation across leading European institutions</p>
          </div>
          <div className="edu-grid">
            <div className="edu-card">
              <h3>University of Geneva</h3>
              <div className="degree">Doctorat en Systèmes d'Information</div>
              <div className="year">2017 — 2026</div>
            </div>
            <div className="edu-card">
              <h3>Tampere University</h3>
              <div className="degree">Doctor of Philosophy (PhD)</div>
              <div className="year">2017 — 2025</div>
            </div>
            <div className="edu-card">
              <h3>University of Cambridge</h3>
              <div className="degree">Visiting Doctoral Researcher</div>
              <div className="year">2019</div>
            </div>
            <div className="edu-card">
              <h3>ETH Zürich</h3>
              <div className="degree">Visiting PhD Student</div>
              <div className="year">2020</div>
            </div>
            <div className="edu-card">
              <h3>University of Bergen</h3>
              <div className="degree">Master of Science</div>
              <div className="year">2008 — 2010</div>
            </div>
            <div className="edu-card">
              <h3>University of Stavanger</h3>
              <div className="degree">Undergraduate Studies</div>
              <div className="year">2006 — 2007</div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ ARTICLES SECTION ============ */}
      <section id="articles" className="articles">
        <div className="container">
          <div className="section-header">
            <h2>Articles &amp; Insights</h2>
            <p>Research and perspectives on digital transformation and IT operating models</p>
          </div>
          <div className="articles-grid">
            <article className="article-card">
              <span className="article-category">Featured research · PhD thesis</span>
              <h3>IT operating model renewal for digital transformation</h3>
              <p>
                Research into how established organizations redesign structures, decision rights,
                and capabilities to advance digital transformation.
              </p>
              <a
                href="https://trepo.tuni.fi/handle/10024/236252"
                target="_blank"
                rel="noopener noreferrer"
                className="article-link"
              >
                Explore the PhD thesis <span aria-hidden="true">→</span>
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* ============ EXPERTISE SECTION ============ */}
      <section id="expertise" className="expertise">
        <div className="container">
          <div className="section-header">
            <h2>Areas of Expertise</h2>
            <p>What I bring to the table</p>
          </div>
          <div className="expertise-grid">
            <div className="expertise-card">
              <div className="expertise-icon">⚙</div>
              <h3>IT Operating Model Design</h3>
              <p>Designing and renewing IT operating models to align technology with business strategy.</p>
            </div>
            <div className="expertise-card">
              <div className="expertise-icon">◈</div>
              <h3>Digital Transformation</h3>
              <p>Strategy and execution of large-scale digital initiatives across complex organizations.</p>
            </div>
            <div className="expertise-card">
              <div className="expertise-icon">⬡</div>
              <h3>Enterprise Architecture</h3>
              <p>Modernizing legacy IT landscapes and designing scalable technology architectures.</p>
            </div>
            <div className="expertise-card">
              <div className="expertise-icon">◉</div>
              <h3>IT Governance & ITIL</h3>
              <p>Service management, governance frameworks, and process optimization at enterprise scale.</p>
            </div>
            <div className="expertise-card">
              <div className="expertise-icon">△</div>
              <h3>Cloud & ERP Transformation</h3>
              <p>Large-scale ERP, cloud migration, and data platform transformations.</p>
            </div>
            <div className="expertise-card">
              <div className="expertise-icon">◇</div>
              <h3>Research & Academia</h3>
              <p>Bridging theory and practice through rigorous academic research in information systems.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CONTACT SECTION ============ */}
      <section id="contact" className="contact">
        <div className="container">
          <div className="section-header">
            <h2>Connect</h2>
            <p>Interested in collaboration, consulting, or research partnerships?</p>
          </div>
          <div className="contact-content">
            <div className="contact-links">
              <a href="https://www.linkedin.com/in/dr-muhammad-suleman-khan-16256314/" target="_blank" rel="noopener noreferrer" className="contact-link">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </a>
              <a href="https://trepo.tuni.fi/handle/10024/236252" target="_blank" rel="noopener noreferrer" className="contact-link">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zm-1.5 18.75h-2.25v-9h2.25v9zm3.75 0h-2.25v-9h2.25v9zm-1.875-10.5c-1.035 0-1.875-.84-1.875-1.875S9.34 4.5 10.375 4.5s1.875.84 1.875 1.875-.84 1.875-1.875 1.875z"/>
                </svg>
                PhD Thesis
              </a>
              <a href="https://www.unige.ch/" target="_blank" rel="noopener noreferrer" className="contact-link">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/>
                </svg>
                University of Geneva
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} Dr. Muhammad Suleman Khan. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
