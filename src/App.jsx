import { useState, useEffect } from "react";
import "./App.css";

const NAV_LINKS = ["About", "Skills", "Projects", "Certifications", "Contact"];

const SKILLS = {
  "Programming": ["C", "C++", "Python"],
  "Cybersecurity & IoT": ["Cybersecurity", "Arduino", "ESP32"],
  "Web & Tools": ["HTML", "CSS", "JavaScript", "Git", "Data Structures"],
};

const PROJECTS = [
  {
    title: "Digital Twin Based Smart Street Light System",
    date: "April 2026",
    desc: "IoT-enabled smart street lighting using ESP32, LDR sensor, and motion detection. Implements automatic brightness control and MQTT/cloud communication to simulate a Digital Twin for remote monitoring.",
    tags: ["ESP32", "IoT", "MQTT", "Smart City"],
  },
  {
    title: "Water Level Measurement System",
    date: "May 2025",
    desc: "Real-time water monitoring system using ESP32, water sensor, and OLED display. Enables data visualization via I2C communication with potential IoT integration.",
    tags: ["ESP32", "I2C", "IoT", "Sensors"],
  },
  {
    title: "Arduino Based Door Lock System",
    date: "May 2025",
    desc: "Password-protected door lock using Arduino Uno, keypad, and servo motor. Implements secure system logic with real-time password validation.",
    tags: ["Arduino", "Embedded", "Security"],
  },
];

const CERTS = [
  { title: "Application of AI and ML", issuer: "BCC&I and IIEST Shibpur", date: "Jan–Feb 2026" },
  { title: "Foundations of Project Management", issuer: "Google", date: "Dec 2025" },
  { title: "Crash Course on Python", issuer: "Google", date: "Jul 2024" },
  { title: "C For Everyone: Programming Fundamentals", issuer: "UC Santa Cruz", date: "Jun 2023" },
];

export default function App() {
  const [activeSection, setActiveSection] = useState("about");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    NAV_LINKS.forEach((l) => {
      const el = document.getElementById(l.toLowerCase());
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="app">
      {/* NAV */}
      <nav className="nav">
        <span className="nav-logo" onClick={() => scrollTo("about")}>SB</span>
        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          {NAV_LINKS.map((l) => (
            <li key={l}>
              <button
                className={activeSection === l.toLowerCase() ? "active" : ""}
                onClick={() => scrollTo(l.toLowerCase())}
              >
                {l}
              </button>
            </li>
          ))}
        </ul>
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </nav>

      <main>
        {/* HERO */}
        <section id="about" className="section hero">
          <div className="hero-inner">
            <div className="hero-text">
              <p className="hero-tag">Computer Science Student · Cybersecurity · IoT</p>
              <h1 className="hero-name">Supratik<br />Biswas</h1>
              <p className="hero-bio">
                Aspiring cybersecurity professional with hands-on experience in embedded systems and IoT. 
                Pursuing B.Tech at Heritage Institute of Technology (2023–2027), building secure, intelligent solutions.
              </p>
              <div className="hero-actions">
                <button className="btn-primary" onClick={() => scrollTo("projects")}>View Projects</button>
                <button className="btn-ghost" onClick={() => scrollTo("contact")}>Get in Touch</button>
              </div>
            </div>
            <div className="hero-card">
              <div className="card-accent" />
              <div className="card-body">
                <div className="card-initials">SB</div>
                <p className="card-uni">Heritage Institute of Technology</p>
                <p className="card-degree">B.Tech Computer Science</p>
                <p className="card-year">2023 – 2027</p>
                <div className="card-divider" />
                <p className="card-location">📍 Kolkata, India</p>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section">
          <div className="section-inner">
            <h2 className="section-title">Skills</h2>
            <div className="skills-grid">
              {Object.entries(SKILLS).map(([cat, items]) => (
                <div className="skill-group" key={cat}>
                  <h3 className="skill-category">{cat}</h3>
                  <div className="skill-tags">
                    {items.map((s) => (
                      <span className="skill-tag" key={s}>{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section section-alt">
          <div className="section-inner">
            <h2 className="section-title">Projects</h2>
            <div className="projects-list">
              {PROJECTS.map((p, i) => (
                <div className="project-card" key={i}>
                  <div className="project-header">
                    <div>
                      <h3 className="project-title">{p.title}</h3>
                      <span className="project-date">{p.date}</span>
                    </div>
                    <span className="project-num">0{i + 1}</span>
                  </div>
                  <p className="project-desc">{p.desc}</p>
                  <div className="project-tags">
                    {p.tags.map((t) => <span className="ptag" key={t}>{t}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section id="certifications" className="section">
          <div className="section-inner">
            <h2 className="section-title">Certifications</h2>
            <div className="certs-grid">
              {CERTS.map((c, i) => (
                <div className="cert-card" key={i}>
                  <div className="cert-dot" />
                  <div>
                    <p className="cert-title">{c.title}</p>
                    <p className="cert-issuer">{c.issuer}</p>
                    <p className="cert-date">{c.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section section-alt">
          <div className="section-inner contact-inner">
            <h2 className="section-title">Contact</h2>
            <p className="contact-sub">Open to internship opportunities and collaborations.</p>
            <div className="contact-links">
              <a href="mailto:biswassupi900@gmail.com" className="contact-item">
                <span className="contact-icon">✉</span>
                <span>biswassupi900@gmail.com</span>
              </a>
              <a href="tel:+917797407490" className="contact-item">
                <span className="contact-icon">📞</span>
                <span>+91 77974 07490</span>
              </a>
              <a href="https://linkedin.com/in/supratik-biswas-396793335" target="_blank" rel="noreferrer" className="contact-item">
                <span className="contact-icon">in</span>
                <span>linkedin.com/in/supratik-biswas-396793335</span>
              </a>
              <a href="https://github.com/Supratikbiswa2" target="_blank" rel="noreferrer" className="contact-item">
                <span className="contact-icon">⌥</span>
                <span>github.com/Supratikbiswa2</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Supratik Biswas · Built with React</p>
      </footer>
    </div>
  );
}
