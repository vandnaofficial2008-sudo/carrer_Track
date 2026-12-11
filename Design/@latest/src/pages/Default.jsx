import { Link } from "react-router-dom";
const LandingPage = () => {
  return (
    <div className="landing-page">

      {/* NAVBAR */}
      <nav className="landing-navbar">
        <Link to="/" className="landing-logo">
          <span className="logo-icon">✦</span>
          CareerTrack
        </Link>

        <div className="landing-nav-links">
          <Link to="/login">Login</Link>
          <Link to="/register" className="nav-cta">
            Get Started
          </Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero-section" id="about">

        <div className="hero-content">
          <span className="hero-tag">
            Your personal career workspace
          </span>

          <h1>
            Your career journey.
            <span> One organized space.</span>
          </h1>

          <p>
            Keep track of job applications, manage opportunities,
            and stay prepared for every next step in your career.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="primary-btn">
              Get Started <span>→</span>
            </Link>

            <a href="#features" className="secondary-btn">
              Explore Features
            </a>
          </div>

          <div className="hero-note">
            ✦ A simpler way to manage your career journey
          </div>
        </div>

        {/* DASHBOARD PREVIEW */}
        <div className="hero-dashboard">
          <div className="dashboard-window">

            <div className="dashboard-topbar">
              <div className="window-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <span>CareerTrack Dashboard</span>
            </div>

            <div className="dashboard-content">
              <div className="dashboard-heading">
                <div>
                  <h3>Overview</h3>
                  <p>Here's your application progress</p>
                </div>
                <span className="dashboard-avatar">U</span>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <span>Total Applications</span>
                  <h2>24</h2>
                  <small>All opportunities</small>
                </div>

                <div className="stat-card">
                  <span>Interviews</span>
                  <h2>06</h2>
                  <small>Keep it going!</small>
                </div>

                <div className="stat-card">
                  <span>Offers</span>
                  <h2>02</h2>
                  <small>Great progress</small>
                </div>
              </div>

              <div className="pipeline-card">
                <div className="pipeline-heading">
                  <h4>Application Pipeline</h4>
                  <span>View all →</span>
                </div>

                <div className="pipeline-item">
                  <div className="company-icon purple">G</div>
                  <div className="company-info">
                    <strong>Google</strong>
                    <small>Frontend Intern</small>
                  </div>
                  <span className="status applied">Applied</span>
                </div>

                <div className="pipeline-item">
                  <div className="company-icon pink">M</div>
                  <div className="company-info">
                    <strong>Microsoft</strong>
                    <small>Software Engineer</small>
                  </div>
                  <span className="status interview">Interview</span>
                </div>

                <div className="pipeline-item">
                  <div className="company-icon blue">A</div>
                  <div className="company-info">
                    <strong>Amazon</strong>
                    <small>SDE Intern</small>
                  </div>
                  <span className="status saved">Saved</span>
                </div>
              </div>

              <p className="preview-disclaimer">
                Illustrative dashboard preview
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="features-section" id="features">
        <div className="section-heading">
          <span>STAY ORGANIZED</span>
          <h2>Everything you need, in one place.</h2>
          <p>
            Spend less time managing spreadsheets and more time
            focusing on opportunities.
          </p>
        </div>

        <div className="features-grid">

          <div className="feature-card">
            <div className="feature-icon lavender-icon">▤</div>
            <h3>Application Tracking</h3>
            <p>
              Keep all your job and internship applications
              organized in one place.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon peach-icon">◷</div>
            <h3>Clear Pipeline</h3>
            <p>
              Track every stage, from saved opportunities
              to interviews and offers.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon blue-icon">✧</div>
            <h3>Interview Planning</h3>
            <p>
              Keep upcoming interviews and important
              application dates visible.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon green-icon">✎</div>
            <h3>Personal Notes</h3>
            <p>
              Save useful details, reminders, and notes
              for every opportunity.
            </p>
          </div>

        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bottom-cta">
        <div>
          <span>YOUR NEXT CHAPTER STARTS HERE</span>
          <h2>Make your next move count.</h2>
          <p>
            Bring your career opportunities together
            and take control of your journey.
          </p>
        </div>

        <Link to="/register" className="cta-button">
          Start Your Journey →
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="landing-footer">
        <Link to="/" className="landing-logo">
          <span className="logo-icon">✦</span>
          CareerTrack
        </Link>

        <p>Organize your opportunities. Own your journey.</p>

        <span>© 2026 CareerTrack. All rights reserved.</span>
      </footer>

    </div>
  );
};

export default LandingPage;
