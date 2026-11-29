import { useState, useEffect, useMemo } from "react";
import * as FaIcons from "react-icons/fa";
import * as SiIcons from "react-icons/si";
import { HiMenu, HiX, HiSun, HiMoon } from "react-icons/hi";

import {
  colors,
  theme,
  profile,
  interests,
  education,
  experience,
  getProjects,
  skills,
  otherSkills,
  certifications,
  achievements,
  socials,
} from "./data";

import Sidebar from "./Sidebar";
import "./App.css";

const PAGES = ["About", "Resume", "Projects", "Certifications", "Extra", "Contact"];

// resolves an icon name string ("FaReact", "SiMongodb"...) to the actual component
function Icon({ name, ...props }) {
  const Cmp = FaIcons[name] || SiIcons[name];
  if (!Cmp) return null;
  return <Cmp {...props} />;
}

function TypingLine({ text, speed = 45 }) {
  const [shown, setShown] = useState("");

  useEffect(() => {
    setShown("");
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setShown(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);

  return (
    <span className="typing-line">
      {shown}
      <span className="typing-cursor">_</span>
    </span>
  );
}

function ParticleField() {
  const particles = useMemo(
    () =>
      Array.from({ length: 22 }, () => ({
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: 2 + Math.random() * 3,
        delay: Math.random() * 8,
        duration: 7 + Math.random() * 8,
      })),
    []
  );

  return (
    <div className="particle-field" aria-hidden="true">
      {particles.map((p, i) => (
        <span
          key={i}
          className="particle"
          style={{
            top: `${p.top}%`,
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function App() {
  const [mode, setMode] = useState("sde");
  const [scheme, setScheme] = useState("dark");
  const [page, setPage] = useState("About");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const t = theme[mode];
  const c = colors[scheme];
  const projects = getProjects(mode);
  const toggleScheme = () => setScheme((s) => (s === "dark" ? "light" : "dark"));

  const goTo = (p) => {
    setPage(p);
    setMobileNavOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <div
      className={"app-root" + (scheme === "light" ? " light-mode" : "")}
      style={{
        "--accent": c.accent,
        "--accent2": c.accent2,
        "--accent-light": c.accentLight,
        "--accent-text": c.accentText,
        "--accent-dark": c.accentDark,
        "--bg": c.bg,
        "--bg-alt": c.bgAlt,
        "--card": c.card,
        "--card-border": c.cardBorder,
        "--text": c.text,
        "--text-dim": c.textDim,
        "--text-muted": c.textMuted,
      }}
    >
      <ParticleField />

      {/* MOBILE TOP BAR */}
      <div className="mobile-topbar">
        <button
          className="mobile-topbar-name"
          onClick={() => goTo("About")}
        >
          {profile.initials}
        </button>
        <div className="mobile-topbar-actions">
          <button
            className="theme-toggle-btn"
            aria-label="Toggle theme"
            onClick={toggleScheme}
          >
            {scheme === "dark" ? <HiSun size={18} /> : <HiMoon size={18} />}
          </button>
          <button
            className="mobile-menu-btn"
            aria-label="Toggle menu"
            onClick={() => setMobileNavOpen((o) => !o)}
          >
            {mobileNavOpen ? <HiX size={22} /> : <HiMenu size={22} />}
          </button>
        </div>
      </div>

      {mobileNavOpen && (
        <div className="mobile-nav-panel">
          {PAGES.map((p) => (
            <button
              key={p}
              className={"mobile-nav-link" + (page === p ? " active" : "")}
              onClick={() => goTo(p)}
            >
              {p}
            </button>
          ))}
          <div className="mobile-nav-modes">
            <button
              className={"mode-pill" + (mode === "sde" ? " active" : "")}
              onClick={() => setMode("sde")}
            >
              SDE
            </button>
            <button
              className={"mode-pill" + (mode === "ml" ? " active" : "")}
              onClick={() => setMode("ml")}
            >
              AI/ML
            </button>
          </div>
        </div>
      )}

      <div className="layout">
        <Sidebar
          t={t}
          mode={mode}
          setMode={setMode}
          scheme={scheme}
          toggleScheme={toggleScheme}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />

        <div className="main-content">
          {/* DESKTOP NAVBAR */}
          <nav className="navbar">
            <ul className="navbar-list">
              {PAGES.map((p) => (
                <li key={p}>
                  <button
                    className={"navbar-link" + (page === p ? " active" : "")}
                    onClick={() => goTo(p)}
                  >
                    {p.toLowerCase()}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* ABOUT */}
          {page === "About" && (
            <article className="page">
              <div className="terminal-hero">
                <TypingLine text="$ whoami" />
                <h2 className="article-title">{profile.name}</h2>
                <p className="hero-tagline">{t.tagline}</p>
              </div>

              <p className="about-text">{t.about}</p>

              <h3 className="section-title">Interests</h3>

              <div className="grid-2">
                {interests.map((it) => (
                  <div key={it.title} className="card interest-card">
                    <div className="card-icon">
                      <Icon name={it.icon} />
                    </div>
                    <h4>{it.title}</h4>
                    <p>{it.desc}</p>
                    <div className="tag-row interest-tags">
                      {it.tags.map((tag) => (
                        <span key={tag} className="tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          )}

          {/* RESUME */}
          {page === "Resume" && (
            <article className="page">
              <h2 className="article-title">Resume</h2>

              <a
                className="btn-outline"
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
              >
                <FaIcons.FaFileDownload /> View / download resume
              </a>

              <h3 className="section-title">Experience</h3>
              <ol className="timeline">
                {experience.map((e) => (
                  <li key={e.org} className="timeline-item">
                    <h4>
                      {e.role}, {e.org}
                    </h4>
                    <span className="timeline-period">{e.period}</span>
                    <ul className="dot-list">
                      {e.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>

              <h3 className="section-title">Education</h3>
              <ol className="timeline">
                {education.map((ed) => (
                  <li key={ed.school} className="timeline-item">
                    <h4>
                      <a href={ed.url} target="_blank" rel="noreferrer">
                        {ed.school}
                      </a>
                    </h4>
                    <span className="timeline-period">{ed.period}</span>
                    <p className="timeline-degree">{ed.degree}</p>
                    <p className="timeline-degree">{ed.detail}</p>
                  </li>
                ))}
              </ol>

              <h3 className="section-title">Skills</h3>
              <div className="card skills-card">
                {skills[mode].map((s) => (
                  <div key={s.name} className="skill-row">
                    <div className="skill-label">
                      <span className="skill-label-text">
                        <Icon name={s.icon} className="skill-icon" />
                        {s.name}
                      </span>
                      <span>{s.pct}%</span>
                    </div>
                    <div className="skill-bg">
                      <div
                        className="skill-fill"
                        style={{ width: `${s.pct}%` }}
                      />
                    </div>
                  </div>
                ))}

                <h4 className="other-skills-title">Other skills</h4>
                <div className="tag-row">
                  {otherSkills.map((s) => (
                    <span key={s.name} className="tag">
                      <Icon name={s.icon} className="tag-icon" />
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          )}

          {/* PROJECTS */}
          {page === "Projects" && (
            <article className="page">
              <h2 className="article-title">Projects</h2>

              <div className="project-grid">
                {projects.map((p) => (
                  <div key={p.key} className="card project-card">
                    <div className="project-card-header">
                      <div className="project-icon">
                        <Icon name={p.icon} />
                      </div>
                      <div>
                        <h4>{p.name}</h4>
                        <p className="project-category">{p.category}</p>
                      </div>
                    </div>

                    <p className="project-desc">{p.desc}</p>

                    {p.highlights?.length > 0 && (
                      <ul className="project-highlights">
                        {p.highlights.map((h, i) => (
                          <li key={i}>
                            <FaIcons.FaCheckCircle className="highlight-icon" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="tag-row">
                      {p.tags.map((tag) => (
                        <span key={tag} className="tag">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {p.url && (
  <a
    href={p.url}
    target="_blank"
    rel="noreferrer"
    className="btn-outline project-link"
  >
    <FaIcons.FaGithub /> View on GitHub
  </a>
)}

{p.liveUrl && (
  <a
    href={p.liveUrl}
    target="_blank"
    rel="noreferrer"
    className="btn-outline project-link"
  >
    <FaIcons.FaExternalLinkAlt /> View Live Project
  </a>
)}
                  </div>
                ))}
              </div>
            </article>
          )}

          {/* CERTIFICATIONS */}
          {page === "Certifications" && (
            <article className="page">
              <h2 className="article-title">Certifications</h2>

              <div className="cert-list">
                {certifications.map((cert) => (
                  <div key={cert.name} className="card cert-card">
                    <div className="cert-icon">
                      <Icon name={cert.icon} />
                    </div>
                    <div className="cert-body">
                      <div className="cert-top-row">
                        <h4>{cert.name}</h4>
                        <span className="cert-date">{cert.date}</span>
                      </div>
                      <p className="cert-issuer">{cert.issuer}</p>
                      <p className="cert-desc">{cert.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          )}

          {/* ACHIEVEMENTS */}
          {page === "Extra" && (
            <article className="page">
              <h2 className="article-title">Achievements</h2>

              <div className="grid-2">
                {achievements.map((a) => (
                  <div key={a.label} className="card achievement-card">
                    <div className="cert-icon">
                      <Icon name={a.icon} />
                    </div>
                    <h4>{a.label}</h4>
                    <p>{a.desc}</p>
                  </div>
                ))}
              </div>
            </article>
          )}

          {/* CONTACT */}
          {page === "Contact" && (
            <article className="page">
              <h2 className="article-title">Contact</h2>

              <div className="mapbox">
                <iframe
                  className="gmap-iframe"
                  title="location-map"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  scrolling="no"
                  loading="lazy"
                  src={`https://maps.google.com/maps?width=1128&height=424&hl=en&q=${encodeURIComponent(
                    profile.mapQuery
                  )}&t=&z=11&ie=UTF8&iwloc=B&output=embed`}
                />
              </div>

              <div className="grid-2" style={{ marginBottom: 24 }}>
                <a className="card contact-card" href={"mailto:" + profile.email}>
                  <FaIcons.FaEnvelope className="contact-icon" />
                  <h4>Email</h4>
                  <p>{profile.email}</p>
                </a>

                {socials.map((s) => (
                  <a
                    key={s.label}
                    className="card contact-card"
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Icon name={s.icon} className="contact-icon" />
                    <h4>{s.label}</h4>
                    <p>View profile</p>
                  </a>
                ))}
              </div>
            </article>
          )}
        </div>
      </div>
    </div>
  );
}
