
import { useState } from "react";
import {
  Mail,
  ArrowUpRight,
  Menu,
  X,
  Code2,
  Sparkles,
  UserRound,
} from "lucide-react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const projects = [
    {
      title: "HazardIQ",
      category: "AI / Machine Learning",
      description:
        "An urban flood nowcasting system combining rainfall and drainage data to support early flood alerts.",
      tech: ["React", "JavaScript", "Leaflet", "AI/ML"],
      link: "https://github.com/pallavisivaram09",
    },
    {
      title: "Blood Donor Management System",
      category: "Java Development",
      description:
        "A team project designed to manage donor records and help users search for blood donors.",
      tech: ["Java", "OOP", "Collections"],
      link: "https://github.com/pallavisivaram09/aoop-p12-codeX",
    },
    {
      title: "SmartLibrary",
      category: "Application Development",
      description:
        "A Java-based library management project focused on organizing library operations.",
      tech: ["Java"],
      link: "https://github.com/pallavisivaram09/SmartLibrary",
    },
    {
      title: "Machine Learning Projects",
      category: "Machine Learning",
      description:
        "A collection of machine learning practice and learning projects.",
      tech: ["Python", "Machine Learning"],
      link: "https://github.com/pallavisivaram09/MachineLearning",
    },
  ];

  const skills = [
    "Java",
    "Python",
    "C Programming",
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Git & GitHub",
    "Data Structures",
    "Machine Learning",
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">
      <header className="navbar">
        <a className="logo" href="#home" onClick={closeMenu}>
          pallavi<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          {["Home", "About", "Skills", "Projects", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
              {item}
            </a>
          ))}
          <a
            className="nav-resume"
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Resume ↗
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot"></span>
              Open to learning & opportunities
            </div>

            <p className="eyebrow">HELLO, I'M</p>

            <h1>
              Pallavi
              <br />
              <span>Telaprolu.</span>
            </h1>

            <h2>
              Computer Science Student <span>&</span> Aspiring Software
              Engineer
            </h2>

            <p className="hero-description">
              I'm a second-year CSE (AI & ML) student at KL University,
              passionate about building meaningful digital experiences and
              exploring technology through code.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-btn">
                Explore my work <ArrowUpRight size={18} />
              </a>

              <a href="#contact" className="secondary-btn">
                Let's connect
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/pallavisivaram09"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Code2 />
              </a>

              <a
                href="https://www.linkedin.com/in/pallavi-telaprolu-71859b395/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <UserRound />
              </a>

              <a href="#contact" aria-label="Email">
                <Mail />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="photo-frame">
              <img
                src="/profile.jpeg"
                alt="Pallavi Telaprolu"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />

              <div className="photo-placeholder">
                <Sparkles size={32} />
                <span>Your photo goes here</span>
                <small>Add your photo as public/profile.jpeg</small>
              </div>
            </div>

            <div className="floating-card card-top">
              <Sparkles size={17} />
              Learning. Building. Growing.
            </div>

            <div className="floating-card card-bottom">
              <Code2 size={19} />
              Turning ideas into code
            </div>

            <div className="decorative-circle"></div>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="section-heading">
            <p className="eyebrow">A LITTLE ABOUT ME</p>
            <h2>Curious mind. Creative spirit.</h2>
          </div>

          <div className="about-content">
            <div className="about-mark">P.</div>

            <div>
              <p>
                I'm currently pursuing my B.Tech in Computer Science and
                Engineering (AI & ML) at KL University. I enjoy learning how
                technology works and turning what I learn into practical
                projects.
              </p>

              <p>
                My interests include frontend development, Java programming,
                problem-solving and machine learning. I'm working towards
                becoming a software engineer and eventually building
                something of my own.
              </p>

              <div className="about-facts">
                <div>
                  <strong>02+</strong>
                  <span>Years of learning</span>
                </div>

                <div>
                  <strong>8.8</strong>
                  <span>First-year score</span>
                </div>

                <div>
                  <strong>AI & ML</strong>
                  <span>Specialization</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="skills section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">WHAT I WORK WITH</p>
            <h2>My technical toolkit.</h2>
            <p>
              Technologies and concepts I'm learning and working with.
            </p>
          </div>

          <div className="skill-list">
            {skills.map((skill) => (
              <span className="skill-pill" key={skill}>
                <Code2 size={16} />
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section className="projects section" id="projects">
          <div className="section-heading">
            <p className="eyebrow">SELECTED WORK</p>
            <h2>Things I've been building.</h2>
            <p>
              A few projects from my development and learning journey.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className="project-number">
                  0{index + 1}
                  <ArrowUpRight size={19} />
                </div>

                <p className="project-category">{project.category}</p>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="tech-list">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <a
                  className="project-link"
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  View project <ArrowUpRight size={17} />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="contact section" id="contact">
          <p className="eyebrow">HAVE A PROJECT IN MIND?</p>

          <h2>
            Let's create something <span>meaningful.</span>
          </h2>

          <p>
            I'm always happy to connect, learn and explore new opportunities.
          </p>

          <a
            className="primary-btn"
            href="mailto:YOUR_EMAIL@gmail.com"
          >
            Say hello <Mail size={18} />
          </a>

          <div className="contact-socials">
            <a
              href="https://github.com/pallavisivaram09"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/pallavi-telaprolu-71859b395/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="logo" href="#home">
          pallavi<span>.</span>
        </a>

        <p>Designed & built with care by Pallavi Telaprolu © 2026</p>

        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;