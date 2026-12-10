import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  Atom,
  AudioLines,
  Check,
  Compass,
  ExternalLink,
  Github,
  GraduationCap,
  Menu,
  Orbit,
  Play,
  Radio,
  Rocket,
  ScanLine,
  Wrench,
  X,
} from "lucide-react";
import { awards, navigation, projects, videoTopics } from "./data.js";

function Reveal({ children, className = "", delay = 0 }) {
  const element = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = element.current;
    if (!node) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
    );
    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={element}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ "--reveal-delay": `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function SectionHeading({ index, eyebrow, title, copy }) {
  return (
    <div className="section-heading">
      <div>
        <p className="section-index"><span>{index}</span> / {eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {copy && <p className="section-intro">{copy}</p>}
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article className={`project-card ${project.featured ? "project-card--featured" : ""}`}>
      <div className={`project-art project-art--${project.visual}`}>
        {project.image ? (
          <img className="project-art-image" src={project.image} alt={project.imageAlt} />
        ) : (
          <Rocket className="project-art-icon" aria-hidden="true" />
        )}
        <span className="project-number">{project.number} / {projects.length.toString().padStart(2, "0")}</span>
        <span className="project-category">{project.category}</span>
      </div>
      <div className="project-content">
        <div className="project-title-row">
          <h3>{project.name}</h3>
          <span className="project-status"><i />{project.status}</span>
        </div>
        {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}
        <p className="project-description">{project.description}</p>
        <ul className="tag-list" aria-label="Technologies">
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        {project.href ? (
          <a className="text-link project-link" href={project.href} target="_blank" rel="noreferrer">
            View repository <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        ) : (
          <span className="project-link project-link--muted">Repository link not listed</span>
        )}
      </div>
    </article>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Vũ Phạm Hùng home">
        <span className="brand-mark">H<span /></span>
        <span>VŨ PHẠM HÙNG<small>ENGINEERING PORTFOLIO</small></span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav id="primary-navigation" className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Primary">
        {navigation.map((item, index) => (
          <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
            <span>0{index + 1}</span>{item.label}
          </a>
        ))}
        <a className="nav-github" href="https://github.com/vphamhung" target="_blank" rel="noreferrer" aria-label="GitHub profile">
          <Github size={16} /> GitHub <ExternalLink size={12} />
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-shell" id="home" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div className="hero-copy">
          <Reveal>
            <p className="eyebrow"><span className="eyebrow-dot" /> AERONAUTICAL ENGINEERING · USTH</p>
            <h1 id="hero-title">VŨ PHẠM<br /><span>HÙNG</span></h1>
            <p className="hero-role">Aeronautical Engineering Student <b>/</b> Physics Olympiad <b>/</b> Engineering &amp; Technology</p>
            <p className="hero-description">
              An aspiring aerospace engineer with a longstanding passion for aircraft, physics, and engineering. Exploring the intersection of aerospace engineering, computational tools, and innovative technology.
            </p>
            <div className="hero-actions">
              <a className="button button--primary" href="#projects">Explore my projects <ArrowRight size={16} /></a>
              <button className="button button--secondary" type="button" disabled aria-describedby="cv-note">
                <ArrowDownToLine size={16} /> Download CV
              </button>
            </div>
            <p className="cv-note" id="cv-note">CV file to be added.</p>
            <div className="hero-social">
              <a href="https://github.com/vphamhung" target="_blank" rel="noreferrer"><Github size={17} /> github.com/vphamhung <ArrowUpRight size={14} /></a>
              <span className="social-divider" />
              <span>HANOI, VIETNAM</span>
            </div>
          </Reveal>
        </div>
        <Reveal className="hero-visual-reveal" delay={160}>
          <div className="orbit-art">
            <img className="hero-art-image" src="/assets/art/hero-orbit.svg" alt="A satellite orbiting a planet" />
            <span className="orbit-label orbit-label--top">OBJECT / 01</span>
            <span className="orbit-label orbit-label--bottom"><span /> ORBITAL STUDIES</span>
            <span className="orbit-coordinate">HANOI<br />VIETNAM</span>
          </div>
        </Reveal>
      </div>
      <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={16} /></a>
      <span className="hero-index">01 — 09</span>
    </section>
  );
}

function About() {
  return (
    <section className="section-shell section-block" id="about">
      <SectionHeading
        index="01"
        eyebrow="A LITTLE ABOUT ME"
        title={<>Curiosity, shaped<br />by flight.</>}
        copy="My path toward aerospace engineering began with a fascination for how aircraft move, what makes them work, and the physics behind flight."
      />
      <div className="about-grid">
        <Reveal className="about-story">
          <p>
            I’m an Aeronautical Engineering student at the University of Science and Technology of Hanoi (USTH), with a longstanding interest in aircraft and aerospace. Building RC aircraft kits from Grade 7 gave that interest a hands-on start—one that continues to inform how I think about structures and mechanical systems.
          </p>
          <p>
            Alongside engineering, my Physics Olympiad background and growing interest in software development motivate me to explore how computational tools can support new ways of understanding and interacting with engineering ideas.
          </p>
          <a className="text-link" href="#education">More about my journey <ArrowRight size={15} /></a>
        </Reveal>
        <Reveal className="about-aside" delay={100}>
          <div className="about-coordinate"><Compass size={18} /><span>AREAS OF CURIOSITY</span></div>
          <div className="interest-row"><span>01</span><b>Aerospace &amp; aircraft</b><Orbit size={17} /></div>
          <div className="interest-row"><span>02</span><b>Physics &amp; mechanics</b><Atom size={17} /></div>
          <div className="interest-row"><span>03</span><b>Engineering software</b><ScanLine size={17} /></div>
          <div className="interest-row"><span>04</span><b>Technology &amp; making</b><Wrench size={17} /></div>
        </Reveal>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section-shell section-block" id="education">
      <SectionHeading
        index="02"
        eyebrow="EDUCATION & RECOGNITION"
        title={<>Learning the<br />foundations.</>}
        copy="University studies and school-level physics achievements—kept distinct, and grounded in the work behind them."
      />
      <div className="education-grid">
        <Reveal className="education-card">
          <div className="education-symbol"><GraduationCap size={22} /></div>
          <p className="eyebrow">UNDERGRADUATE STUDENT</p>
          <h3>University of Science<br />and Technology of Hanoi</h3>
          <p className="degree-name">Aeronautical Engineering</p>
          <div className="education-meta"><span>USTH</span><span>Current studies</span></div>
          <div className="team-note"><span className="team-dot" /><span><b>USTH Physics Olympiad Team</b><small>Member</small></span></div>
        </Reveal>
        <Reveal className="awards-panel" delay={120}>
          <div className="awards-heading"><span>PHYSICS OLYMPIAD</span><small>HIGH SCHOOL ACHIEVEMENTS</small></div>
          <div className="award-list">
            {awards.map((award, index) => (
              <article className="award-item" key={award.year}>
                <span className="award-year">{award.year}</span>
                <span className="award-marker">{index === 0 ? <Check size={12} /> : "·"}</span>
                <div><h3>{award.award}</h3><p>{award.event}</p></div>
              </article>
            ))}
          </div>
          <p className="award-caption">School and cluster-level awards; not university-level results.</p>
        </Reveal>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section-shell section-block" id="experience">
      <SectionHeading
        index="03"
        eyebrow="ENGINEERING EXPERIENCE"
        title={<>Built by hand.<br />Driven by curiosity.</>}
      />
      <Reveal className="experience-card">
        <div className="experience-visual">
          <img className="experience-art-image" src="/assets/art/rc-aircraft.svg" alt="Top-view blueprint of an RC aircraft" />
          <span className="visual-caption">RC AIRCRAFT / ASSEMBLY STUDY</span>
          <span className="visual-coord">01 — HANDS-ON</span>
        </div>
        <div className="experience-copy">
          <p className="eyebrow"><Radio size={14} /> EARLY ENGINEERING EXPERIENCE</p>
          <h3>RC Aircraft<br />Kit Assembly</h3>
          <p>Approximately six years of hands-on experience assembling radio-controlled aircraft kits, beginning in Grade 7. This early experience helped develop a longstanding interest in aircraft structures, mechanical systems, and aviation.</p>
          <div className="experience-timeline">
            <div><span className="timeline-dot timeline-dot--active" /><b>Grade 7</b><small>First aircraft kits</small></div>
            <span className="timeline-rule" />
            <div><span className="timeline-dot" /><b>~6 years</b><small>Hands-on assembly</small></div>
            <span className="timeline-rule" />
            <div><span className="timeline-dot" /><b>Today</b><small>Engineering curiosity</small></div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Skills() {
  const groups = [
    { title: "CAD & Engineering Design", icon: <ScanLine size={17} />, skills: [["Fusion 360", "Advanced"], ["CATIA", "Advanced"]] },
    { title: "Programming", icon: <span className="code-glyph">&lt;/&gt;</span>, skills: [["Python", "Basic"], ["C", "Basic"]] },
    { title: "English", icon: <span className="language-glyph">Aa</span>, skills: [["IELTS Academic", "Overall Band 6.0"]] },
  ];
  return (
    <section className="section-shell section-block section-block--compact" id="skills">
      <SectionHeading index="04" eyebrow="TOOLS & CAPABILITIES" title="Tools I work with." />
      <div className="skills-grid">
        {groups.map((group, index) => (
          <Reveal className="skill-card" delay={index * 80} key={group.title}>
            <div className="skill-heading">{group.icon}<h3>{group.title}</h3></div>
            {group.skills.map(([name, level]) => (
              <div className="skill-row" key={name}><span>{name}</span><small>{level}</small></div>
            ))}
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section-shell section-block" id="projects">
      <SectionHeading
        index="05"
        eyebrow="SELECTED WORK"
        title={<>Projects at the<br />edge of ideas.</>}
        copy="A small collection of engineering, software, and music-learning projects. The satellite viewer leads because it brings interactive technology and aerospace models together."
      />
      <div className="projects-grid">
        {projects.map((project, index) => (
          <Reveal key={project.number} delay={index % 2 ? 110 : 0}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
      <div className="projects-footnote"><span /> Project descriptions reflect available documentation. Prototype does not imply flight or safety-critical use.</div>
    </section>
  );
}

function VideoShowcase() {
  return (
    <section className="section-shell section-block" id="videos">
      <SectionHeading
        index="06"
        eyebrow="VIDEO SHOWCASE"
        title="Work in motion."
        copy="A home for build footage, design walkthroughs, and engineering demonstrations. Video links have not been added yet."
      />
      <div className="video-grid">
        {videoTopics.map((topic, index) => (
          <Reveal className="video-card" delay={index * 90} key={topic.number}>
            <div className={`video-art video-art--${topic.visual}`}>
              <div className="video-art-grid" />
              <span className="video-play" aria-hidden="true"><Play size={16} fill="currentColor" /></span>
              {topic.visual === "aircraft" && <span className="video-plane-mark" aria-hidden="true">✦</span>}
              {topic.visual === "cad" && <span className="video-cad-mark" aria-hidden="true">⌖</span>}
              {topic.visual === "project" && <AudioLines className="video-project-mark" size={40} strokeWidth={1} aria-hidden="true" />}
              <span className="video-index">{topic.number} / VIDEO</span>
            </div>
            <div className="video-details"><div><h3>{topic.title}</h3><p>{topic.detail}</p></div><span className="video-unavailable">Link to be added</span></div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Interests() {
  return (
    <section className="section-shell interests-block" aria-labelledby="interests-title">
      <Reveal className="interests-inner">
        <div><p className="section-index">A LITTLE BEYOND ENGINEERING</p><h2 id="interests-title">A quieter kind of <em>harmony.</em></h2></div>
        <p className="interests-copy">Away from the workbench, piano, violin, and classical music offer a different way to listen, practise, and pay attention.</p>
        <div className="interests-tags"><span><AudioLines size={15} /> Piano</span><span>Violin</span><span>Classical music</span></div>
      </Reveal>
    </section>
  );
}

function Contact() {
  return (
    <section className="section-shell contact-section" id="contact">
      <Reveal className="contact-content">
        <p className="eyebrow"><span className="eyebrow-dot" /> CONTACT</p>
        <h2>Let’s talk about<br /><span>what takes flight.</span></h2>
        <p className="contact-intro">For conversations about engineering, technology, or shared curiosity.</p>
        <div className="contact-links">
          <a className="contact-link" href="https://github.com/vphamhung" target="_blank" rel="noreferrer">
            <span className="contact-link-icon"><Github size={19} /></span>
            <span><small>GITHUB</small><b>github.com/vphamhung</b></span>
            <ArrowUpRight size={16} />
          </a>
          <a className="contact-link" href="mailto:vuphamhung.008@gmail.com">
            <span className="contact-link-icon"><span className="at-sign">@</span></span>
            <span><small>EMAIL</small><b>vuphamhung.008@gmail.com</b></span>
            <ArrowUpRight size={16} />
          </a>
        </div>
      </Reveal>
      <div className="contact-orbit" aria-hidden="true"><Orbit size={240} strokeWidth={0.45} /><span /></div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer section-shell">
      <a className="footer-name" href="#home">VŨ PHẠM HÙNG<span>Aeronautical Engineering Student · USTH</span></a>
      <a className="footer-github" href="https://github.com/vphamhung" target="_blank" rel="noreferrer"><Github size={15} /> GitHub <ArrowUpRight size={13} /></a>
      <p>© {new Date().getFullYear()} Vũ Phạm Hùng. Built with curiosity.</p>
    </footer>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = ["home", ...navigation.map((item) => item.href.slice(1)), "skills", "videos"];
    const nodes = sections.map((id) => document.getElementById(id)).filter(Boolean);
    if (!("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.2, 0.5, 1] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="page-noise" aria-hidden="true" />
      <Header />
      <main id="main-content">
        <Hero />
        <div className="signal-strip" aria-label="Areas of interest">
          <span>AEROSPACE ENGINEERING</span><i /><span>PHYSICS</span><i /><span>COMPUTATIONAL TOOLS</span><i /><span>TECHNOLOGY</span>
        </div>
        <About />
        <Education />
        <Experience />
        <Skills />
        <Projects />
        <VideoShowcase />
        <Interests />
        <Contact />
      </main>
      <Footer />
      <a className={`back-to-top ${activeSection !== "home" ? "is-visible" : ""}`} href="#home" aria-label="Back to top"><ArrowDown size={15} /></a>
    </>
  );
}
