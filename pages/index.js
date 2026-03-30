import Head from 'next/head'
import { useState } from 'react'

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', message: '', service: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    window.location.href = `mailto:jacob@coletech.group?subject=Service Inquiry - ${formData.service || 'General'}&body=Name: ${formData.name}%0AEmail: ${formData.email}%0A%0A${formData.message}`
    setSubmitted(true)
  }

  return (
    <>
      <Head>
        <title>Cole Tech Group | IT Infrastructure & Systems Consulting</title>
        <meta name="description" content="Professional IT infrastructure, server setup, network configuration, and systems consulting for small businesses and home offices in the Fort Worth area." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="site">

        {/* NAV */}
        <nav className="nav">
          <div className="nav-inner">
            <a href="#" className="nav-logo">
              <span className="logo-hex">⬡</span>
              <span className="logo-text">COLE TECH GROUP</span>
            </a>
            <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
              <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
              <a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a>
              <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
              <a href="#contact" className="nav-cta" onClick={() => setMenuOpen(false)}>Get in Touch</a>
            </div>
            <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
              <span></span><span></span><span></span>
            </button>
          </div>
        </nav>

        {/* HERO */}
        <section className="hero grid-bg">
          <div className="hero-glow" />
          <div className="container">
            <div className="hero-tag">
              <span className="tag-dot" />
              Fort Worth, TX · Available Now
            </div>
            <h1 className="hero-title">
              Enterprise-Grade IT<br />
              <span className="accent">Without the Enterprise Price</span>
            </h1>
            <p className="hero-sub">
              Server setup, network infrastructure, and systems management for small businesses and home offices — built right, managed simply.
            </p>
            <div className="hero-actions">
              <a href="#contact" className="btn-primary">Start a Project</a>
              <a href="#services" className="btn-ghost">View Services</a>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-num">NAS</span>
                <span className="stat-label">Storage & Backups</span>
              </div>
              <div className="stat-div" />
              <div className="stat">
                <span className="stat-num">LAN</span>
                <span className="stat-label">Network Setup</span>
              </div>
              <div className="stat-div" />
              <div className="stat">
                <span className="stat-num">24/7</span>
                <span className="stat-label">Retainer Support</span>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="section" id="services">
          <div className="container">
            <div className="section-header">
              <span className="section-tag">// services</span>
              <h2>What I Do</h2>
              <p>Practical infrastructure solutions that actually work — no bloat, no unnecessary complexity.</p>
            </div>
            <div className="services-grid">
              {services.map((s, i) => (
                <div className="service-card" key={i}>
                  <div className="service-icon">{s.icon}</div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <ul className="service-list">
                    {s.items.map((item, j) => (
                      <li key={j}><span className="check">→</span>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section className="section section-alt grid-bg" id="pricing">
          <div className="container">
            <div className="section-header">
              <span className="section-tag">// pricing</span>
              <h2>Transparent Pricing</h2>
              <p>No surprise invoices. No hourly ambiguity on retainers. Just clear, fair rates.</p>
            </div>

            <div className="pricing-label">One-Time Projects</div>
            <div className="projects-grid">
              {projects.map((p, i) => (
                <div className="project-card" key={i}>
                  <div className="project-name">{p.name}</div>
                  <div className="project-price">{p.price}</div>
                  <div className="project-desc">{p.desc}</div>
                </div>
              ))}
            </div>

            <div className="pricing-label" style={{marginTop: '3rem'}}>Monthly Retainers</div>
            <div className="retainer-grid">
              {retainers.map((r, i) => (
                <div className={`retainer-card ${r.featured ? 'featured' : ''}`} key={i}>
                  {r.featured && <div className="featured-badge">Most Popular</div>}
                  <div className="retainer-tier">{r.tier}</div>
                  <div className="retainer-price">{r.price}<span>/mo</span></div>
                  <ul className="retainer-features">
                    {r.features.map((f, j) => (
                      <li key={j}><span className="check">→</span>{f}</li>
                    ))}
                  </ul>
                  <a href="#contact" className={r.featured ? 'btn-primary' : 'btn-ghost'}>Get Started</a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section" id="about">
          <div className="container">
            <div className="about-grid">
              <div className="about-content">
                <span className="section-tag">// about</span>
                <h2>Built on Real Experience</h2>
                <p>I'm Jacob Cole, an IT professional based in Fort Worth, TX. I've spent years building and maintaining my own infrastructure — from TrueNAS storage servers to complex network configurations and automation workflows.</p>
                <p>I started Cole Tech Group to help small businesses and home offices get reliable, self-managed infrastructure without paying enterprise consulting rates. Every setup I deliver is one I'd run myself.</p>
                <div className="about-tags">
                  {skills.map((s, i) => <span className="skill-tag" key={i}>{s}</span>)}
                </div>
              </div>
              <div className="about-terminal">
                <div className="terminal-bar">
                  <span className="t-dot red" /><span className="t-dot yellow" /><span className="t-dot green" />
                  <span className="t-title">jacob@coletech ~ </span>
                </div>
                <div className="terminal-body">
                  <p><span className="t-prompt">$</span> whoami</p>
                  <p className="t-out">jacob_cole // IT Infrastructure Specialist</p>
                  <p><span className="t-prompt">$</span> cat expertise.txt</p>
                  <p className="t-out">→ NAS & Server Architecture</p>
                  <p className="t-out">→ Network Design & VLANs</p>
                  <p className="t-out">→ Homelab & Virtualization</p>
                  <p className="t-out">→ Automation & Systems Mgmt</p>
                  <p className="t-out">→ Backup & Disaster Recovery</p>
                  <p><span className="t-prompt">$</span> echo $LOCATION</p>
                  <p className="t-out">Fort Worth, TX</p>
                  <p><span className="t-prompt">$</span> echo $STATUS</p>
                  <p className="t-out t-green">Available for new projects ✓</p>
                  <p className="t-cursor"><span className="t-prompt">$</span> <span className="blink">█</span></p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="section section-alt grid-bg" id="contact">
          <div className="container">
            <div className="section-header">
              <span className="section-tag">// contact</span>
              <h2>Let's Talk</h2>
              <p>Tell me what you're working with and I'll get back to you within one business day.</p>
            </div>
            <div className="contact-grid">
              <form className="contact-form" onSubmit={handleSubmit}>
                {submitted ? (
                  <div className="form-success">
                    <span>✓</span>
                    <p>Your email client should have opened. If not, reach me directly at <a href="mailto:jacob@coletech.group">jacob@coletech.group</a></p>
                  </div>
                ) : (
                  <>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Name</label>
                        <input type="text" required placeholder="Your name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                      </div>
                      <div className="form-group">
                        <label>Email</label>
                        <input type="email" required placeholder="your@email.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Service Interested In</label>
                      <select value={formData.service} onChange={e => setFormData({...formData, service: e.target.value})}>
                        <option value="">Select a service...</option>
                        <option>NAS / Server Setup</option>
                        <option>Network Infrastructure</option>
                        <option>Home Lab Buildout</option>
                        <option>IT Audit</option>
                        <option>Monthly Retainer</option>
                        <option>General IT Support</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Tell me about your project</label>
                      <textarea required rows={5} placeholder="What are you working with? What problems are you trying to solve?" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} />
                    </div>
                    <button type="submit" className="btn-primary btn-full">Send Message →</button>
                  </>
                )}
              </form>
              <div className="contact-info">
                <div className="contact-item">
                  <span className="contact-label">Email</span>
                  <a href="mailto:jacob@coletech.group">jacob@coletech.group</a>
                </div>
                <div className="contact-item">
                  <span className="contact-label">Location</span>
                  <span>Fort Worth, TX</span>
                </div>
                <div className="contact-item">
                  <span className="contact-label">Response Time</span>
                  <span>Within 1 business day</span>
                </div>
                <div className="contact-item">
                  <span className="contact-label">Availability</span>
                  <span className="available">● Available for new projects</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="footer">
          <div className="container footer-inner">
            <div className="footer-logo">
              <span className="logo-hex">⬡</span>
              <span>COLE TECH GROUP LLC</span>
            </div>
            <p className="footer-copy">© 2026 Cole Tech Group LLC · Fort Worth, TX · <a href="mailto:jacob@coletech.group">jacob@coletech.group</a></p>
          </div>
        </footer>

      </div>

      <style jsx>{`
        .site { min-height: 100vh; }

        /* NAV */
        .nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          background: rgba(8, 15, 23, 0.85);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border);
        }
        .nav-inner {
          max-width: 1200px; margin: 0 auto; padding: 0 2rem;
          display: flex; align-items: center; justify-content: space-between;
          height: 64px;
        }
        .nav-logo {
          display: flex; align-items: center; gap: 0.6rem;
          font-family: var(--font-mono); font-size: 13px; font-weight: 600;
          color: var(--text-primary); letter-spacing: 0.1em;
        }
        .logo-hex { color: var(--blue); font-size: 20px; }
        .nav-links { display: flex; align-items: center; gap: 2rem; }
        .nav-links a {
          font-size: 14px; color: var(--text-secondary);
          transition: color 0.2s; font-weight: 500;
        }
        .nav-links a:hover { color: var(--text-primary); }
        .nav-cta {
          background: var(--blue) !important; color: white !important;
          padding: 0.5rem 1.2rem; border-radius: 6px;
          font-weight: 600 !important; font-size: 13px !important;
          transition: opacity 0.2s !important;
        }
        .nav-cta:hover { opacity: 0.85; }
        .menu-toggle {
          display: none; flex-direction: column; gap: 5px;
          background: none; border: none; cursor: pointer; padding: 4px;
        }
        .menu-toggle span {
          display: block; width: 22px; height: 2px;
          background: var(--text-secondary); border-radius: 1px;
        }

        /* HERO */
        .hero {
          min-height: 100vh; display: flex; align-items: center;
          padding: 8rem 0 4rem; position: relative; overflow: hidden;
        }
        .hero-glow {
          position: absolute; top: 20%; left: 50%; transform: translateX(-50%);
          width: 600px; height: 400px;
          background: radial-gradient(ellipse, rgba(74,158,255,0.08) 0%, transparent 70%);
          pointer-events: none;
        }
        .container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; width: 100%; }
        .hero-tag {
          display: inline-flex; align-items: center; gap: 0.5rem;
          font-family: var(--font-mono); font-size: 12px; color: var(--blue);
          border: 1px solid var(--border); padding: 0.4rem 1rem;
          border-radius: 100px; margin-bottom: 2rem; letter-spacing: 0.05em;
        }
        .tag-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: var(--blue); animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; } 50% { opacity: 0.4; }
        }
        .hero-title {
          font-size: clamp(2.4rem, 5vw, 4rem); font-weight: 600;
          line-height: 1.15; margin-bottom: 1.5rem; letter-spacing: -0.02em;
          max-width: 700px;
        }
        .accent { color: var(--blue); }
        .hero-sub {
          font-size: 1.15rem; color: var(--text-secondary);
          max-width: 540px; margin-bottom: 2.5rem; line-height: 1.7;
        }
        .hero-actions { display: flex; gap: 1rem; margin-bottom: 4rem; flex-wrap: wrap; }
        .btn-primary {
          background: var(--blue); color: white; padding: 0.75rem 1.8rem;
          border-radius: 8px; font-weight: 600; font-size: 15px;
          transition: all 0.2s; display: inline-block; border: none; cursor: pointer;
          font-family: var(--font-sans);
        }
        .btn-primary:hover { background: #3a8ee0; transform: translateY(-1px); }
        .btn-ghost {
          background: transparent; color: var(--text-primary);
          padding: 0.75rem 1.8rem; border-radius: 8px; font-weight: 500;
          font-size: 15px; border: 1px solid var(--border); transition: all 0.2s;
          display: inline-block;
        }
        .btn-ghost:hover { border-color: var(--border-hover); color: var(--blue); }
        .btn-full { width: 100%; text-align: center; }
        .hero-stats {
          display: flex; align-items: center; gap: 2rem;
          padding-top: 2rem; border-top: 1px solid var(--border);
        }
        .stat { display: flex; flex-direction: column; gap: 0.2rem; }
        .stat-num {
          font-family: var(--font-mono); font-size: 1.4rem;
          font-weight: 600; color: var(--blue);
        }
        .stat-label { font-size: 12px; color: var(--text-muted); letter-spacing: 0.05em; }
        .stat-div { width: 1px; height: 40px; background: var(--border); }

        /* SECTIONS */
        .section { padding: 6rem 0; }
        .section-alt { background: var(--bg-dark); }
        .section-header { text-align: center; max-width: 580px; margin: 0 auto 4rem; }
        .section-tag {
          font-family: var(--font-mono); font-size: 12px; color: var(--blue);
          letter-spacing: 0.1em; display: block; margin-bottom: 1rem;
        }
        .section-header h2 {
          font-size: clamp(1.8rem, 3vw, 2.4rem); font-weight: 600;
          letter-spacing: -0.02em; margin-bottom: 1rem;
        }
        .section-header p { color: var(--text-secondary); font-size: 1rem; }

        /* SERVICES */
        .services-grid {
          display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.5rem;
        }
        .service-card {
          background: var(--bg-card); border: 1px solid var(--border);
          border-radius: 12px; padding: 2rem;
          transition: all 0.3s;
        }
        .service-card:hover {
          border-color: var(--border-hover);
          background: var(--bg-card-hover);
          transform: translateY(-2px);
        }
        .service-icon { font-size: 1.8rem; margin-bottom: 1rem; }
        .service-card h3 { font-size: 1.1rem; font-weight: 600; margin-bottom: 0.75rem; }
        .service-card p { color: var(--text-secondary); font-size: 14px; margin-bottom: 1.2rem; }
        .service-list { list-style: none; display: flex; flex-direction: column; gap: 0.4rem; }
        .service-list li {
          font-size: 13px; color: var(--text-secondary);
          display: flex; align-items: center; gap: 0.5rem;
        }
        .check { color: var(--blue); font-family: var(--font-mono); font-size: 11px; }

        /* PRICING */
        .pricing-label {
          font-family: var(--font-mono); font-size: 12px; color: var(--text-muted);
          letter-spacing: 0.1em; margin-bottom: 1.5rem; text-transform: uppercase;
        }
        .projects-grid {
          display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem;
          margin-bottom: 1rem;
        }
        .project-card {
          background: var(--bg-card); border: 1px solid var(--border);
          border-radius: 10px; padding: 1.5rem;
        }
        .project-name { font-size: 14px; font-weight: 600; margin-bottom: 0.5rem; }
        .project-price {
          font-family: var(--font-mono); font-size: 1.2rem; color: var(--blue);
          font-weight: 600; margin-bottom: 0.5rem;
        }
        .project-desc { font-size: 13px; color: var(--text-secondary); }
        .retainer-grid {
          display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.5rem;
        }
        .retainer-card {
          background: var(--bg-card); border: 1px solid var(--border);
          border-radius: 12px; padding: 2rem; position: relative;
          display: flex; flex-direction: column; gap: 1rem;
        }
        .retainer-card.featured {
          border-color: var(--blue); background: linear-gradient(135deg, var(--bg-card), rgba(74,158,255,0.05));
        }
        .featured-badge {
          position: absolute; top: -12px; left: 50%; transform: translateX(-50%);
          background: var(--blue); color: white; font-size: 11px; font-weight: 600;
          padding: 0.25rem 0.75rem; border-radius: 100px; white-space: nowrap;
          font-family: var(--font-mono); letter-spacing: 0.05em;
        }
        .retainer-tier { font-family: var(--font-mono); font-size: 12px; color: var(--text-muted); letter-spacing: 0.1em; }
        .retainer-price {
          font-size: 2.2rem; font-weight: 600; color: var(--text-primary);
          font-family: var(--font-mono);
        }
        .retainer-price span { font-size: 1rem; color: var(--text-muted); }
        .retainer-features { list-style: none; display: flex; flex-direction: column; gap: 0.6rem; flex: 1; }
        .retainer-features li {
          font-size: 14px; color: var(--text-secondary);
          display: flex; align-items: flex-start; gap: 0.5rem;
        }

        /* ABOUT */
        .about-grid {
          display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center;
        }
        .about-content .section-tag { text-align: left; }
        .about-content h2 {
          font-size: clamp(1.8rem, 3vw, 2.4rem); font-weight: 600;
          letter-spacing: -0.02em; margin-bottom: 1.5rem; margin-top: 0.5rem;
        }
        .about-content p { color: var(--text-secondary); margin-bottom: 1rem; }
        .about-tags { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 1.5rem; }
        .skill-tag {
          font-family: var(--font-mono); font-size: 11px; color: var(--blue);
          border: 1px solid var(--border); padding: 0.3rem 0.75rem;
          border-radius: 4px; letter-spacing: 0.05em;
        }
        .about-terminal {
          background: #050c14; border: 1px solid var(--border);
          border-radius: 12px; overflow: hidden; font-family: var(--font-mono);
        }
        .terminal-bar {
          background: var(--bg-card); padding: 0.75rem 1rem;
          display: flex; align-items: center; gap: 0.4rem;
          border-bottom: 1px solid var(--border);
        }
        .t-dot { width: 10px; height: 10px; border-radius: 50%; }
        .t-dot.red { background: #ff5f57; }
        .t-dot.yellow { background: #febc2e; }
        .t-dot.green { background: #28c840; }
        .t-title { font-size: 12px; color: var(--text-muted); margin-left: auto; }
        .terminal-body { padding: 1.5rem; display: flex; flex-direction: column; gap: 0.4rem; }
        .terminal-body p { font-size: 13px; line-height: 1.5; }
        .t-prompt { color: var(--blue); margin-right: 0.5rem; }
        .t-out { color: var(--text-secondary); padding-left: 1.2rem; }
        .t-green { color: #28c840 !important; }
        .t-cursor { margin-top: 0.4rem; }
        .blink { animation: blink 1s infinite; }
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }

        /* CONTACT */
        .contact-grid {
          display: grid; grid-template-columns: 1fr 340px; gap: 4rem; align-items: start;
        }
        .contact-form {
          background: var(--bg-card); border: 1px solid var(--border);
          border-radius: 12px; padding: 2.5rem;
        }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .form-group { display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 1.2rem; }
        .form-group label { font-size: 13px; color: var(--text-secondary); font-weight: 500; }
        .form-group input, .form-group textarea, .form-group select {
          background: var(--bg-deep); border: 1px solid var(--border);
          border-radius: 8px; padding: 0.75rem 1rem; color: var(--text-primary);
          font-family: var(--font-sans); font-size: 14px;
          transition: border-color 0.2s; outline: none;
          appearance: none;
        }
        .form-group input:focus, .form-group textarea:focus, .form-group select:focus {
          border-color: var(--blue);
        }
        .form-group input::placeholder, .form-group textarea::placeholder { color: var(--text-muted); }
        .form-success {
          text-align: center; padding: 2rem; color: var(--text-secondary);
        }
        .form-success span { font-size: 2rem; display: block; margin-bottom: 1rem; color: #28c840; }
        .contact-info { display: flex; flex-direction: column; gap: 2rem; padding-top: 1rem; }
        .contact-item { display: flex; flex-direction: column; gap: 0.3rem; }
        .contact-label { font-family: var(--font-mono); font-size: 11px; color: var(--text-muted); letter-spacing: 0.1em; }
        .contact-item a, .contact-item span { font-size: 15px; color: var(--text-primary); }
        .available { color: #28c840 !important; font-size: 14px !important; }

        /* FOOTER */
        .footer {
          border-top: 1px solid var(--border); padding: 2rem 0;
          background: var(--bg-deep);
        }
        .footer-inner {
          display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem;
        }
        .footer-logo {
          display: flex; align-items: center; gap: 0.5rem;
          font-family: var(--font-mono); font-size: 12px; color: var(--text-muted);
          letter-spacing: 0.1em;
        }
        .footer-copy { font-size: 13px; color: var(--text-muted); }
        .footer-copy a { color: var(--text-muted); }
        .footer-copy a:hover { color: var(--blue); }

        /* RESPONSIVE */
        @media (max-width: 768px) {
          .nav-links { 
            display: none; flex-direction: column; position: absolute;
            top: 64px; left: 0; right: 0;
            background: var(--bg-deep); border-bottom: 1px solid var(--border);
            padding: 1.5rem 2rem; gap: 1.5rem;
          }
          .nav-links.open { display: flex; }
          .menu-toggle { display: flex; }
          .hero-stats { flex-wrap: wrap; gap: 1.5rem; }
          .about-grid { grid-template-columns: 1fr; gap: 2rem; }
          .contact-grid { grid-template-columns: 1fr; }
          .form-row { grid-template-columns: 1fr; }
          .retainer-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </>
  )
}

const services = [
  {
    icon: '🗄️',
    title: 'NAS & Server Setup',
    desc: 'Professional storage and server configuration built for reliability and easy management.',
    items: ['TrueNAS & custom NAS builds', 'RAID configuration & monitoring', 'Remote access setup', 'Automated backups']
  },
  {
    icon: '🔌',
    title: 'Network Infrastructure',
    desc: 'Clean, fast, and secure networks designed to grow with your business.',
    items: ['Router & switch configuration', 'VLAN setup & segmentation', 'Wi-Fi optimization', 'Firewall & security rules']
  },
  {
    icon: '🖥️',
    title: 'Home Lab Consulting',
    desc: 'Full homelab design, buildout, and documentation tailored to your needs.',
    items: ['Architecture planning', 'Virtualization setup', 'Service deployment', 'Documentation & runbooks']
  },
  {
    icon: '🛠️',
    title: 'General IT Support',
    desc: 'Hands-on support for the day-to-day issues that slow your business down.',
    items: ['Workstation setup & repair', 'Software troubleshooting', 'Hardware recommendations', 'On-site & remote support']
  }
]

const projects = [
  { name: 'NAS / Server Setup', price: '$300–600', desc: 'Install, configure, network integration, basic security' },
  { name: 'Network Infrastructure', price: '$200–500', desc: 'Router/switch setup, VLANs, Wi-Fi optimization' },
  { name: 'Home Lab Buildout', price: '$400–800', desc: 'Full homelab design, setup, and documentation' },
  { name: 'IT Audit', price: '$150–300', desc: 'Review existing setup, deliver written recommendations' },
]

const retainers = [
  {
    tier: 'BASIC',
    price: '$125',
    features: [
      'Remote support up to 2 hrs/mo',
      'Monthly check-in & monitoring',
      'Email support',
      'Next business day response'
    ]
  },
  {
    tier: 'STANDARD',
    price: '$300',
    featured: true,
    features: [
      'Remote + occasional on-site support',
      'Up to 5 hrs/mo included',
      'System updates & patch management',
      'Backup monitoring & testing',
      'Priority email & phone support'
    ]
  },
  {
    tier: 'PREMIUM',
    price: '$600',
    features: [
      'Unlimited remote support',
      'Proactive infrastructure management',
      'Priority on-site response',
      'Quarterly infrastructure review',
      'Dedicated phone line'
    ]
  }
]

const skills = [
  'TrueNAS', 'Linux', 'Networking', 'Proxmox',
  'Virtualization', 'Automation', 'Backup & Recovery', 'VLANs', 'Firewalls'
]
