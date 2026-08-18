import { useState } from "react";
import * as FaIcons from "react-icons/fa";
import * as SiIcons from "react-icons/si";
import { HiChevronDown, HiSun, HiMoon } from "react-icons/hi";
import { profile, socials } from "./data";

function SocialIcon({ name }) {
  const Cmp = FaIcons[name] || SiIcons[name];
  return Cmp ? <Cmp /> : null;
}

export default function Sidebar({
  t,
  mode,
  setMode,
  scheme,
  toggleScheme,
  sidebarOpen,
  setSidebarOpen,
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <aside className={"sidebar" + (sidebarOpen ? " active" : "")}>
      <button
        className="theme-toggle-btn sidebar-theme-toggle"
        aria-label="Toggle theme"
        onClick={toggleScheme}
        title={scheme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      >
        {scheme === "dark" ? <HiSun size={16} /> : <HiMoon size={16} />}
      </button>

      <div className="sidebar-info">
        {profile.photo && !imgError ? (
          <img
            src={encodeURI(profile.photo)}
            alt={profile.name}
            className="avatar-photo"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="avatar-box">{profile.initials}</div>
        )}

        <div className="info-content">
          <h1 className="name">{profile.name}</h1>
          <p className="title">{t.label} mode</p>
        </div>

        <button
          className="info-more-btn"
          onClick={() => setSidebarOpen((o) => !o)}
        >
          <span>Contacts</span>
          <HiChevronDown
            style={{
              transform: sidebarOpen ? "rotate(180deg)" : "none",
              transition: "transform .25s ease",
            }}
          />
        </button>
      </div>

      <div className="sidebar-info-more">
        <div className="separator" />

        <ul className="contacts-list">
          <li className="contact-item">
            <div className="contact-icon-box">
              <FaIcons.FaEnvelope />
            </div>
            <div className="contact-info">
              <p className="contact-title">Email</p>
              <a href={"mailto:" + profile.email} className="contact-link">
                {profile.email}
              </a>
            </div>
          </li>

          <li className="contact-item">
            <div className="contact-icon-box">
              <FaIcons.FaMapMarkerAlt />
            </div>
            <div className="contact-info">
              <p className="contact-title">Location</p>
              <address className="contact-link">{profile.location}</address>
            </div>
          </li>

          <li className="contact-item">
            <div className="contact-icon-box">
              <FaIcons.FaFileAlt />
            </div>
            <div className="contact-info">
              <p className="contact-title">Resume</p>
              <a
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                className="contact-link"
              >
                View / download
              </a>
            </div>
          </li>
        </ul>

        <div className="separator" />

        <ul className="social-list">
          {socials.map((s) => (
            <li key={s.label} className="social-item">
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="social-link"
                aria-label={s.label}
                title={s.label}
              >
                <SocialIcon name={s.icon} />
              </a>
            </li>
          ))}
        </ul>

        <div className="separator" />

        <div className="mode-toggle-row">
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
    </aside>
  );
}