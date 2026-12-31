import React, { useEffect, useState } from 'react';

const PROJECTS = [
  {
    title: 'AutoTest Pro',
    category: 'QA Automation',
    desc: 'Reusable API and browser test runner with automated failure screenshots. An 11-check run caught that Orion rendered a 972px layout inside a 390px mobile viewport.',
    tech: ['Python', 'FastAPI', 'Playwright', 'HTTPX'],
    live: 'https://autotest-pro-shubham-tumane.onrender.com/',
    github: 'https://github.com/Shubham-tumane007/autotest-pro',
  },
  {
    title: 'DocuMind AI',
    category: 'AI / LLM',
    desc: 'Document assistant that ranks passages using TF-IDF and cosine similarity, linking Gemini answers directly to page citations so readers can verify every claim.',
    tech: ['React', 'FastAPI', 'SQLite', 'Gemini API'],
    live: 'https://documind-ai-shubham-tumane.onrender.com/',
    github: 'https://github.com/Shubham-tumane007/documind-ai',
  },
  {
    title: 'Orion Hybrid AI Chatbot',
    category: 'AI / LLM',
    desc: 'General-purpose hybrid chatbot that routes exact FAQ matches locally and falls back cleanly when the Gemini API is unavailable.',
    tech: ['Python', 'Flask', 'JavaScript', 'Gemini API', 'SQLite', 'Docker'],
    live: 'https://orion-hybrid-ai-chatbot.onrender.com/',
    github: 'https://github.com/Shubham-tumane007/orion-hybrid-ai-chatbot',
  },
  {
    title: 'CareerBoard',
    category: 'Full-Stack',
    desc: 'Full-stack job application tracker that highlights overdue follow-ups, groups applications by interview and offer status, and exports filtered records to CSV.',
    tech: ['React', 'Spring Boot', 'MySQL', 'Docker'],
    live: 'https://careerboard-job-tracker.onrender.com/',
    github: 'https://github.com/Shubham-tumane007/careerboard-job-tracker',
  },
  {
    title: 'Chapter & Co.',
    category: 'Full-Stack',
    desc: 'Online bookstore with JWT authentication and a transactional checkout that validates stock, calculates totals server-side, and updates orders and inventory atomically.',
    tech: ['Java', 'Spring Boot', 'React', 'MySQL'],
    live: 'https://chapter-co-shubham-tumane.onrender.com/',
    github: 'https://github.com/Shubham-tumane007/chapter-and-co-bookstore',
  },
];

const EXPERIENCE = [
  {
    role: 'Associate, LLM Post-Training (Full-time)',
    company: 'Ethara AI',
    date: 'Jun 2026 – Dec 2026',
    bullets: [
      'Ranked 2nd among 26 annotators while completing ~20 tasks per day; averaged 4/5 on MultiMango for trajectory evaluation.',
      'Reviewed coding agents’ actions, tool outputs, and final answers to flag unsupported claims, missed instructions, and reasoning errors.',
      'Created issue localization tasks for Python, Go, and Rust repositories, including a SQL optimizer defect in Apache DataFusion.',
      'Ran Python graders in Docker with Harbor to verify reference solutions earned full credit and empty submissions scored zero.',
      'Reviewed peer submissions and coached interns and new hires on applying evaluation rubrics.',
    ],
  },
  {
    role: 'AI Intern (2 Months)',
    company: 'Aspire Nexus Technology',
    date: '2025',
    certIndex: 13,
    bullets: [
      'Completed a 2-month applied AI internship working on structured AI workflows, prompt evaluation, and project delivery.',
    ],
  },
  {
    role: 'Artificial Intelligence Intern (2 Months)',
    company: 'Internzvalley',
    date: 'May 2024 – Jun 2024',
    certIndex: 14,
    bullets: [
      'Completed a 2-month Artificial Intelligence internship focusing on foundational AI/ML scripting and data preparation.',
    ],
  },
];

const SKILLS = [
  {
    category: 'AI & LLM Evaluation',
    items: [
      'LLM Post-Training',
      'Agent Trajectory Analysis',
      'Rubric Design',
      'SFT & RLHF Data Review',
      'Gemini API',
      'TF-IDF & Cosine Similarity',
    ],
  },
  {
    category: 'Software Development',
    items: [
      'Python',
      'Java',
      'JavaScript',
      'SQL',
      'FastAPI',
      'Spring Boot',
      'React',
      'Flask',
      'MySQL',
      'SQLite',
      'PostgreSQL',
    ],
  },
  {
    category: 'QA Automation & DevOps',
    items: [
      'Playwright',
      'HTTPX',
      'REST API Testing',
      'Docker',
      'Harbor',
      'Git',
      'GitHub Actions',
      'WSL',
    ],
  },
  {
    category: 'Languages',
    items: ['English', 'Hindi', 'Marathi', 'Basic Japanese'],
  },
];

const CERTIFICATES = [
  {
    title: 'AWS Academy Machine Learning Foundations',
    issuer: 'AWS Academy • 20 Hours',
    date: 'Mar 2025',
    category: 'AI & Data',
    image: '/assets/certs/aws-ml.jpg',
    verifyUrl: 'https://www.credly.com/go/AEOS4eRK',
  },
  {
    title: 'AWS ML Foundations Digital Badge',
    issuer: 'AWS Academy Graduate',
    date: 'Mar 2025',
    category: 'AI & Data',
    image: '/assets/certs/aws-badge.png',
    verifyUrl: 'https://www.credly.com/go/AEOS4eRK',
  },
  {
    title: 'Python Web Developer (Grade A+)',
    issuer: 'ICT Academy & Infosys Foundation',
    date: 'Aug 2025',
    category: 'Development',
    image: '/assets/certs/ict-python.jpg',
  },
  {
    title: 'Career Essentials in Data Analysis',
    issuer: 'Microsoft & LinkedIn Learning',
    date: 'Jul 2024',
    category: 'AI & Data',
    image: '/assets/certs/ms-linkedin-data.jpg',
  },
  {
    title: 'Learning Data Analytics: 1 Foundations',
    issuer: 'LinkedIn Learning',
    date: 'Jul 2024',
    category: 'AI & Data',
    image: '/assets/certs/linkedin-da1.jpg',
  },
  {
    title: 'Learning Data Analytics Part 2',
    issuer: 'LinkedIn Learning',
    date: 'Jul 2024',
    category: 'AI & Data',
    image: '/assets/certs/linkedin-da2.jpg',
  },
  {
    title: 'JavaScript Foundations Professional',
    issuer: 'Mozilla & LinkedIn Learning',
    date: 'Jul 2024',
    category: 'Development',
    image: '/assets/certs/js-mozilla.jpg',
  },
  {
    title: 'RDBMS PostgreSQL Training (92.50%)',
    issuer: 'Spoken Tutorial, IIT Bombay',
    date: 'Dec 2024',
    category: 'Development',
    image: '/assets/certs/postgres-spoken.jpg',
  },
  {
    title: 'Java Bootcamp',
    issuer: 'LetsUpgrade • NSDC & GDG MAD',
    date: 'Jan 2025',
    category: 'Development',
    image: '/assets/certs/java-bootcamp.jpg',
  },
  {
    title: 'C Training Completion',
    issuer: 'Spoken Tutorial, IIT Bombay',
    date: 'Apr 2023',
    category: 'Development',
    image: '/assets/certs/c-cert.jpg',
  },
  {
    title: 'TCS iON Career Edge — Young Professional',
    issuer: 'Tata Consultancy Services',
    date: 'Jan 2024',
    category: 'Professional',
    image: '/assets/certs/tcs-yp.jpg',
  },
  {
    title: 'Communication Skills',
    issuer: 'TCS iON',
    date: 'Apr 2023',
    category: 'Professional',
    image: '/assets/certs/tcs-comm.jpg',
  },
  {
    title: 'Interview Skills',
    issuer: 'TCS iON',
    date: 'Apr 2023',
    category: 'Professional',
    image: '/assets/certs/tcs-interview.jpg',
  },
  {
    title: 'Internship Completion Certificate',
    issuer: 'Aspire Nexus Technology',
    date: '2025',
    category: 'Internships',
    image: '/assets/certs/aspire-nexus.jpg',
  },
  {
    title: 'Artificial Intelligence Internship',
    issuer: 'Internzvalley',
    date: 'Jun 2024',
    category: 'Internships',
    image: '/assets/certs/internzvalley.jpg',
  },
];

export default function App() {
  const [projFilter, setProjFilter] = useState('All');
  const [certFilter, setCertFilter] = useState('All');
  const [activeCert, setActiveCert] = useState(null);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredProjects =
    projFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === projFilter);

  const filteredCerts =
    certFilter === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === certFilter);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError('');
    setSent(false);
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: 'e66333d5-ee5a-464b-8e3a-e6756e13b571',
          subject: `New Portfolio Message from ${form.name}`,
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSent(true);
        setForm({ name: '', email: '', message: '' });
        setTimeout(() => setSent(false), 6000);
      } else {
        setError('Message send nahi ho paya. Please email directly.');
      }
    } catch {
      setError('Network error. Please try again or email directly.');
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <div className="page-bg" />

      <header className="navbar">
        <div className="nav-inner">
          <a href="#home" className="brand">
            <span className="brand-dot" />
            Shubham Tumane
          </a>
          <nav className="nav-links">
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#certifications">Certificates</a>
            <a href="#education">Education</a>
          </nav>
          <a href="#contact" className="nav-cta">Get in Touch</a>
        </div>
      </header>

      <main className="container">
        {/* Hero */}
        <section id="home" className="hero">
          <div className="hero-card">
            <div>
              <div className="status-pill">
                <span className="status-dot" />
                Available immediately • Indore, MP, India
              </div>
              <h1>Shubham Tumane</h1>
              <div className="hero-role">
                LLM Evaluator • Full-Stack Developer • QA Automation Engineer
              </div>
              <p className="hero-desc">
                Six months at Ethara AI evaluating coding agents, designing benchmarks,
                and running Dockerized Python graders. Built a Playwright test runner and
                deployed five full-stack &amp; AI web applications.
              </p>

              <div className="btn-row">
                <a href="#projects" className="btn btn-primary">Explore Projects</a>
                <a
                  href="/assets/Shubham_Tumane_Resume.pdf"
                  download="Shubham_Tumane_Resume.pdf"
                  className="btn btn-outline"
                >
                  Download Resume (PDF)
                </a>
              </div>

              <div className="social-links">
                <a
                  href="https://github.com/Shubham-tumane007"
                  target="_blank"
                  rel="noreferrer"
                  className="social-chip"
                >
                  GitHub ↗
                </a>
                <a
                  href="https://linkedin.com/in/shubhamtumane"
                  target="_blank"
                  rel="noreferrer"
                  className="social-chip"
                >
                  LinkedIn ↗
                </a>
                <a
                  href="mailto:shubhamjbtumane@gmail.com"
                  className="social-chip"
                >
                  shubhamjbtumane@gmail.com
                </a>
              </div>
            </div>

            <div className="photo-box">
              <div className="photo-frame">
                <img src="/assets/profile.jpg" alt="Shubham Tumane" />
              </div>
              <div className="photo-badge">Ranked #2 / 26 @ Ethara AI</div>
            </div>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">2nd / 26</div>
              <div className="stat-label">Ethara AI Annotator Rank</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">4.0 / 5</div>
              <div className="stat-label">MultiMango Avg. Rating</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">5 Live</div>
              <div className="stat-label">Deployed Docker Web Apps</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">8.73 / 10</div>
              <div className="stat-label">B.Tech CSE (AI &amp; ML) CGPA</div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience">
          <div className="section-header">
            <div>
              <div className="eyebrow">Career</div>
              <h2 className="section-title">Work Experience &amp; Internships</h2>
            </div>
          </div>

          <div className="timeline">
            {EXPERIENCE.map((exp) => (
              <div className="card" key={exp.company}>
                <div className="exp-head">
                  <div>
                    <div className="exp-role">{exp.role}</div>
                    <div className="exp-company">{exp.company}</div>
                  </div>
                  <div className="exp-date">{exp.date}</div>
                </div>
                <ul className="exp-list">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
                {typeof exp.certIndex === 'number' && (
                  <button
                    className="inline-cert-btn"
                    onClick={() => setActiveCert(CERTIFICATES[exp.certIndex])}
                  >
                    View Internship Certificate ↗
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects">
          <div className="section-header">
            <div>
              <div className="eyebrow">Portfolio</div>
              <h2 className="section-title">Selected Projects</h2>
              <p className="section-sub">
                Five live applications deployed on Render with public GitHub repositories.
              </p>
            </div>
          </div>

          <div className="filter-row">
            {['All', 'AI / LLM', 'Full-Stack', 'QA Automation'].map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${projFilter === cat ? 'active' : ''}`}
                onClick={() => setProjFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filteredProjects.map((p) => (
              <div className="card project-card" key={p.title}>
                <div>
                  <div className="project-cat">{p.category}</div>
                  <h3 className="project-title">{p.title}</h3>
                  <p className="project-desc">{p.desc}</p>
                  <div className="tag-row">
                    {p.tech.map((t) => (
                      <span className="tag" key={t}>{t}</span>
                    ))}
                  </div>
                </div>
                <div className="project-actions">
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    className="proj-link proj-link-live"
                  >
                    Live Demo ↗
                  </a>
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="proj-link proj-link-gh"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills">
          <div className="section-header">
            <div>
              <div className="eyebrow">Capabilities</div>
              <h2 className="section-title">Technical Skills &amp; Tools</h2>
            </div>
          </div>
          <div className="skills-grid">
            {SKILLS.map((s) => (
              <div className="card" key={s.category}>
                <h3 className="skills-cat">{s.category}</h3>
                <div className="tag-row" style={{ marginBottom: 0 }}>
                  {s.items.map((item) => (
                    <span className="tag" key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Certificates Gallery */}
        <section id="certifications">
          <div className="section-header">
            <div>
              <div className="eyebrow">Credentials</div>
              <h2 className="section-title">Certificates &amp; Published Work</h2>
              <p className="section-sub">
                Click any certificate card to inspect the full-resolution image.
              </p>
            </div>
          </div>

          <div className="filter-row">
            {['All', 'AI & Data', 'Development', 'Internships', 'Professional'].map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${certFilter === cat ? 'active' : ''}`}
                onClick={() => setCertFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="certs-grid">
            {filteredCerts.map((c) => (
              <div
                className="card cert-card"
                key={c.title}
                onClick={() => setActiveCert(c)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setActiveCert(c)}
              >
                <div className="cert-thumb-wrap">
                  <img src={c.image} alt={c.title} loading="lazy" />
                </div>
                <div className="cert-body">
                  <div>
                    <div className="cert-title">{c.title}</div>
                    <div className="cert-meta">{c.issuer}</div>
                  </div>
                  <div className="cert-foot">
                    <span>{c.date}</span>
                    <span>View Full ↗</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Published E-Book */}
          <div className="card ebook-card">
            <img
              src="/assets/ebook.jpg"
              alt="How to Craft Your Personality E-Book Cover"
              className="ebook-cover"
            />
            <div>
              <div className="eyebrow">Published E-Book</div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.35rem' }}>
                How to Craft Your Personality
              </h3>
              <p className="section-sub" style={{ marginTop: 0 }}>
                Authored a 17-page personal development e-book published on Amazon Kindle.
              </p>
            </div>
            <a
              href="https://www.amazon.in/craft-your-personality-Shubham-Tumane-ebook/dp/B0D14T329W/ref=sr_1_1?sr=8-1"
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              View on Amazon ↗
            </a>
          </div>
        </section>

        {/* Education */}
        <section id="education">
          <div className="section-header">
            <div>
              <div className="eyebrow">Academics</div>
              <h2 className="section-title">Education</h2>
            </div>
          </div>
          <div className="card">
            <div className="exp-head" style={{ marginBottom: '0.4rem' }}>
              <div>
                <div className="exp-role">
                  B.Tech in Computer Science and Engineering (AI &amp; ML)
                </div>
                <div className="exp-company">
                  IPS Academy, Institute of Engineering and Science, Indore
                </div>
              </div>
              <div className="exp-date">2022 – 2026</div>
            </div>
            <p className="cert-meta" style={{ fontSize: '0.94rem' }}>
              Credit-weighted CGPA: <strong style={{ color: 'var(--ink)' }}>8.73 / 10</strong>
            </p>
          </div>
        </section>

        {/* Contact */}
        <section id="contact">
          <div className="section-header">
            <div>
              <div className="eyebrow">Get In Touch</div>
              <h2 className="section-title">Contact</h2>
            </div>
          </div>

          <div className="contact-grid">
            <div className="card">
              <h3 style={{ marginBottom: '0.5rem' }}>Let&apos;s connect</h3>
              <p className="project-desc" style={{ marginBottom: '1rem' }}>
                Open to immediate full-time opportunities in AI / LLM Evaluation,
                Software Development, and QA Automation.
              </p>
              <div className="contact-item">
                <span className="contact-label">Location</span>
                <span className="contact-val">Indore, Madhya Pradesh, India</span>
              </div>
              <div className="contact-item">
                <span className="contact-label">Phone</span>
                <span className="contact-val">+91 9691790321</span>
              </div>
              <div className="contact-item">
                <span className="contact-label">Email</span>
                <a href="mailto:shubhamjbtumane@gmail.com" className="contact-val" style={{ color: 'var(--primary)' }}>
                  shubhamjbtumane@gmail.com
                </a>
              </div>
            </div>

            <form className="card" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your message..."
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={sending}>
                {sending ? 'Sending...' : 'Send Message'}
              </button>
              {sent && (
                <div className="toast">
                  Message sent successfully! I&apos;ll get back to you soon.
                </div>
              )}
              {error && (
                <div className="toast" style={{ background: '#fef2f2', borderColor: '#fecaca', color: '#dc2626' }}>
                  {error}
                </div>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          © 2026 Shubham Tumane. Built with React &amp; Docker.
        </div>
      </footer>

      {/* Certificate Lightbox Modal */}
      {activeCert && (
        <div className="modal-backdrop" onClick={() => setActiveCert(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div className="modal-title">{activeCert.title}</div>
                <div className="modal-sub">
                  {activeCert.issuer} • {activeCert.date}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                {activeCert.verifyUrl && (
                  <a
                    href={activeCert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="proj-link proj-link-live"
                  >
                    Verify Badge ↗
                  </a>
                )}
                <button className="modal-close" onClick={() => setActiveCert(null)}>
                  Close ✕
                </button>
              </div>
            </div>
            <div className="modal-body">
              <img src={activeCert.image} alt={activeCert.title} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
