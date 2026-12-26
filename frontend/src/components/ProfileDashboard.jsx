import profileImg from '../assets/profile.jpg'
import {
  BriefcaseIcon,
  CodeIcon,
  EmailIcon,
  GitHubIcon,
  GraduationCapIcon,
  LinkedInIcon,
  MenuIcon,
  SparklesIcon,
  TwitterXIcon,
} from './Icons'

const SKILLS = [
  'Java',
  'JavaScript',
  'React',
  'Node.js',
  'Express',
  'FastAPI',
  'SQL',
  'MongoDB',
  'PostgreSQL',
  'LLM APIs',
]

export default function ProfileDashboard({ onOpenSidebar, onAskAI }) {
  return (
    <main className="chat-window">
      <header className="chat-header">
        <div className="chat-header-left">
          <button
            type="button"
            className="menu-toggle-btn"
            onClick={onOpenSidebar}
            aria-label="Open sidebar menu"
          >
            <MenuIcon size={20} />
          </button>

          <div className="chat-brand-btn" style={{ cursor: 'default' }}>
            <span className="ai-badge ai-badge--sm" aria-hidden="true">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </span>
            <span className="chat-header-title">Profile Dashboard</span>
          </div>

          <span className="status-pill" aria-label="Status: Available">
            <span className="status-dot" aria-hidden="true" />
            <span>Available</span>
          </span>
        </div>

        <button
          type="button"
          className="ask-ai-header-btn"
          onClick={onAskAI}
        >
          <SparklesIcon size={14} />
          <span>Ask AI Assistant</span>
        </button>
      </header>

      <div className="chat-scroll-area">
        <div className="profile-dashboard">
          {/* Hero Card */}
          <section className="pd-card pd-hero-card">
            <div className="pd-hero-top">
              <img
                src={profileImg}
                alt="Kartik Kumar Mishra"
                className="pd-avatar"
              />
              <div className="pd-hero-info">
                <div className="pd-name-row">
                  <h1 className="pd-name">Kartik Kumar Mishra</h1>
                  <span className="pd-opportunity-pill">
                    <span className="status-dot" aria-hidden="true" />
                    <span>Open to Opportunities</span>
                  </span>
                </div>
                <p className="pd-headline">
                  Software Developer | Backend &amp; Full-Stack Development | Exploring Generative AI
                </p>
                <p className="pd-bio">
                  A developer passionate about building practical software solutions, backend
                  systems and AI-powered applications.
                </p>
                <p className="pd-location">
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>Mumbai, India</span>
                </p>
              </div>
            </div>

            <div className="pd-hero-actions">
              <div className="pd-social-pills">
                <a
                  href="https://www.linkedin.com/in/kartik-kumar-mishra/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pd-social-pill"
                >
                  <LinkedInIcon size={14} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://github.com/kartik9823"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pd-social-pill"
                >
                  <GitHubIcon size={14} />
                  <span>GitHub</span>
                </a>
                <a
                  href="mailto:kartik.kumar.mishra0905@gmail.com"
                  className="pd-social-pill"
                >
                  <EmailIcon size={14} />
                  <span>Email</span>
                </a>
                <a
                  href="https://x.com/KartikKumar9823"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pd-social-pill"
                >
                  <TwitterXIcon size={14} />
                  <span>X (Twitter)</span>
                </a>
              </div>

              <a
                href="tel:+91 8169778483"
                className="pd-contact-btn"
                title="Call Kartik Kumar Mishra"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>Contact Me</span>
              </a>
            </div>
          </section>

          {/* Experience Card */}
          <section className="pd-card">
            <div className="pd-card-header">
              <span className="pd-card-icon">
                <BriefcaseIcon size={16} />
              </span>
              <h2 className="pd-card-title">Experience</h2>
            </div>

            <div className="pd-exp-item">
              <div className="pd-exp-top">
                <div>
                  <h3 className="pd-exp-role">Software Development Intern</h3>
                  <p className="pd-exp-company">First-Buy Rewards</p>
                </div>
                <span className="pd-date-pill">June 2025 – September 2025</span>
              </div>

              <ul className="pd-exp-bullets">
                <li>
                  Built and maintained backend API endpoints and full-stack product features
                  for rewards workflows.
                </li>
                <li>
                  Collaborated with the engineering team on debugging, testing, and iterative
                  code reviews.
                </li>
              </ul>

              <p className="pd-exp-tech">
                React · JavaScript · Redux · REST APIs · AWS
              </p>
            </div>
          </section>

          {/* Education Card */}
          <section className="pd-card">
            <div className="pd-card-header">
              <span className="pd-card-icon">
                <GraduationCapIcon size={16} />
              </span>
              <h2 className="pd-card-title">Education</h2>
            </div>

            <div className="pd-edu-timeline">
              <div className="pd-edu-item">
                <span className="pd-edu-dot is-active" aria-hidden="true" />
                <div className="pd-edu-content">
                  <div className="pd-edu-top">
                    <h3 className="pd-edu-school">
                      Bharati Vidyapeeth College of Engineering, Pune
                    </h3>
                    <span className="pd-edu-year">2022–2026</span>
                  </div>
                  <p className="pd-edu-degree">
                    B.Tech — Electronics and Telecommunication Engineering
                  </p>
                  <p className="pd-edu-score">CGPA: 8.4/10</p>
                </div>
              </div>

              <div className="pd-edu-item">
                <span className="pd-edu-dot" aria-hidden="true" />
                <div className="pd-edu-content">
                  <h3 className="pd-edu-school">Class 12 — Kendriya Vidyalaya</h3>
                  <p className="pd-edu-score">Percentage: 80.2%</p>
                </div>
              </div>

              <div className="pd-edu-item">
                <span className="pd-edu-dot" aria-hidden="true" />
                <div className="pd-edu-content">
                  <h3 className="pd-edu-school">Class 10 — Kendriya Vidyalaya</h3>
                  <p className="pd-edu-score">Percentage: 83.2%</p>
                </div>
              </div>
            </div>
          </section>

          {/* Technical Skills Card */}
          <section className="pd-card">
            <div className="pd-card-header">
              <span className="pd-card-icon">
                <CodeIcon size={16} />
              </span>
              <h2 className="pd-card-title">Technical Skills</h2>
            </div>

            <div className="pd-skills-wrap">
              {SKILLS.map((skill) => (
                <span key={skill} className="pd-skill-pill">
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <p className="pd-quote">
            &ldquo;Stay curious, keep creating, and let every idea become something meaningful.&rdquo;
          </p>
        </div>
      </div>
    </main>
  )
}
