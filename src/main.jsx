import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Brain,
  BrainCircuit,
  ChevronDown,
  Cloud,
  Code2,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  Network,
  Shield,
  Terminal,
  Users,
  Workflow,
  X,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Flip from "gsap/Flip";
import Lenis from "lenis";
import professionalPhoto from "../assets/professional-pic.jpeg";
import heroPortrait from "../assets/hero-portrait.png";
import "./styles.css";

gsap.registerPlugin(ScrollTrigger, Flip);

const navItems = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Achievements", "achievements"],
  ["Leadership", "leadership"],
  ["Education", "education"],
  ["Contact", "contact"],
];

const skillGroups = [
  {
    title: "Programming Languages",
    items: ["Python", "Java", "C", "JavaScript"],
  },
  {
    title: "Web Development",
    items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Node.js"],
  },
  {
    title: "Database",
    items: ["MySQL", "SQLite", "PostgreSQL"],
  },
  {
    title: "Development Tools",
    items: ["Git", "GitHub", "VS Code", "MS Suite"],
  },
  {
    title: "Emerging Technologies",
    items: ["Artificial Intelligence", "Machine Learning", "Cloud Computing", "Cybersecurity", "Network Security"],
  },
];

const projects = [
  {
    number: "01",
    label: "SIH 2026 / NTRO",
    title: "AI-Driven Multi-Vendor Network Security Compliance Auditor",
    summary: "An intelligent compliance system that normalises multi-vendor configurations and produces explainable, evidence-based assessments.",
    details: [
      "Selected at the university level for Smart India Hackathon 2026, SIH26155.",
      "Normalises multi-vendor configuration syntax and detects unknown or unsupported structures.",
      "Uses a human-in-the-loop workflow to improve system decisions through expert feedback.",
      "Maps findings to CIS Benchmarks and NIST SP 800-53 with evidence-based remediation.",
    ],
    stack: ["Python", "React", "FastAPI", "Netmiko", "NAPALM", "NLP / ML"],
  },
  {
    number: "02",
    label: "FULL-STACK SYSTEM",
    title: "Auto Rickshaw Management System",
    summary: "A management platform for stand operations, vehicle availability, bookings, driver information and demand analytics.",
    details: [
      "Locate stands and check vehicle availability.",
      "Manage driver registration, booking requests and ride records.",
      "Support ratings, reviews and an administrative dashboard.",
      "Track demand trends through operational analytics.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Node.js", "MySQL"],
  },
  {
    number: "03",
    label: "AI HACKATHON CONCEPT",
    title: "SehatSathi: AI Voice Medical Assistant",
    summary: "A conceptual conversational assistant designed to make basic health information more accessible to rural and semi-urban communities.",
    details: [
      "Supports voice-based and text-based interaction.",
      "Uses local-language and accessibility-first experiences.",
      "Provides conversational AI guidance rather than a production medical diagnosis.",
      "Demonstrates how accessible technology can reduce information gaps.",
    ],
    stack: ["AI Voice", "Conversational AI", "Accessibility"],
  },
];

const achievements = [
  {
    year: "2026",
    label: "UNIVERSITY SELECTION",
    title: "Smart India Hackathon 2026",
    text: "Selected at university level for SIH 2026 Problem Statement ID SIH26155, NTRO.",
  },
  {
    year: "2026",
    label: "FINAL ROUND",
    title: "Web Designing Competition",
    text: "Selected for the final round, recognising strong visual design and frontend implementation.",
  },
  {
    year: "2026",
    label: "NCC ARM Y WING",
    title: "NCC Recognition",
    text: "Cadet Senior Under Officer with RDC and SNIC participation and Best in Army Wings Trophy 2026 recognition.",
  },
];

const leadership = [
  {
    icon: Shield,
    title: "Cadet Senior Under Officer",
    text: "NCC Army Wing leadership role, carrying responsibility for coordination, discipline and team direction.",
  },
  {
    icon: Users,
    title: "Camps & Team Management",
    text: "Completed RDC and SNIC, gaining experience in demanding team environments, camp operations and communication.",
  },
  {
    icon: Award,
    title: "Discipline & Responsibility",
    text: "Built consistency, accountability and resilience through structured military training and service.",
  },
];

const interests = [
  { title: "Artificial Intelligence", icon: BrainCircuit },
  { title: "Machine Learning", icon: Brain },
  { title: "Cloud Computing", icon: Cloud },
  { title: "AI + Cloud Integration", icon: Workflow },
  { title: "Cybersecurity", icon: Shield },
  { title: "Network Security", icon: Network },
  { title: "Software Development", icon: Code2 },
  { title: "Competitive Programming", icon: Terminal },
];

function Navigation() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="topbar">
        <a className="logo" href="#home" aria-label="Adhik D Shetty home">
          <span className="logo-name"><b>A</b>DHIK D SHETTY</span>
        </a>
        <nav className={`nav-links ${open ? "is-open" : ""}`} aria-label="Main navigation">
          {navItems.map(([label, id], index) => (
            <a className={index === 0 ? "active" : ""} href={`#${id}`} key={id} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <button className="menu-button" type="button" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>
    </>
  );
}

function SectionHeading({ kicker, title, accent }) {
  return (
    <header className="section-heading">
      <p className="eyebrow">{kicker}</p>
      <h2>{title} {accent && <em>{accent}</em>}</h2>
    </header>
  );
}

function App() {
  const pageRef = useRef(null);
  const portraitTriggerRef = useRef(null);
  const [portraitOpen, setPortraitOpen] = useState(false);
  const [openSkills, setOpenSkills] = useState(0);
  const [openProject, setOpenProject] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const isFormComplete = form.name.trim() && form.email.trim() && form.message.trim();

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    let lenis;
    let rafTicker;

    if (!reduceMotion) {
      lenis = new Lenis({
        lerp: 0.075,
        smoothWheel: true,
        wheelMultiplier: 0.9,
      });
      lenis.on("scroll", ScrollTrigger.update);
      rafTicker = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(rafTicker);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      if (!reduceMotion) {
        gsap.from(".hero-copy > *", {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.09,
          delay: 0.25,
          ease: "power3.out",
        });
        gsap.from(".topbar", { y: -25, opacity: 0, duration: 0.7, delay: 0.15, ease: "power3.out" });
        gsap.from(".portrait-stage", { x: 45, opacity: 0, duration: 1, delay: 0.35, ease: "power3.out" });

        gsap.utils.toArray(".reveal").forEach((section) => {
          gsap.fromTo(section.querySelectorAll(".section-heading, .personal-card, .about-visual, .accordion-item, .project-case, .info-card, .timeline article, .interest-grid article, .contact-grid"), {
            y: 42,
            opacity: 0,
          }, {
            y: 0,
            opacity: 1,
            duration: 0.82,
            stagger: 0.075,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 84%",
              once: true,
            },
          });
        });

        gsap.to(".portrait-stage img", {
          y: -7,
          scale: 1.018,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    }, pageRef);

    const pointerMove = (event) => {
      if (!finePointer) return;
      pageRef.current?.style.setProperty("--spotlight-x", `${event.clientX}px`);
      pageRef.current?.style.setProperty("--spotlight-y", `${event.clientY}px`);

      const hero = pageRef.current?.querySelector(".hero-panel");
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      if (reduceMotion || rect.width === 0) return;
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      gsap.to(".portrait-stage", {
        rotateY: x * 2.2,
        rotateX: y * -1.8,
        x: x * 3,
        y: y * 2,
        duration: 0.8,
        ease: "power2.out",
        overwrite: true,
      });
    };

    const cardCleanup = [];
    if (finePointer && !reduceMotion) {
      pageRef.current?.querySelectorAll(".project-case, .info-card, .interest-grid article").forEach((card) => {
        const move = (event) => {
          const rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          gsap.to(card, {
            rotateY: x * 4,
            rotateX: y * -4,
            y: -4,
            duration: 0.45,
            ease: "power2.out",
            overwrite: true,
          });
        };
        const leave = () => gsap.to(card, { rotateX: 0, rotateY: 0, y: 0, duration: 0.6, ease: "power3.out" });
        card.addEventListener("mousemove", move);
        card.addEventListener("mouseleave", leave);
        cardCleanup.push(() => {
          card.removeEventListener("mousemove", move);
          card.removeEventListener("mouseleave", leave);
        });
      });
    }

    pageRef.current?.addEventListener("pointermove", pointerMove);

    return () => {
      pageRef.current?.removeEventListener("pointermove", pointerMove);
      cardCleanup.forEach((cleanup) => cleanup());
      ctx.revert();
      if (lenis) {
        lenis.off("scroll", ScrollTrigger.update);
        if (rafTicker) gsap.ticker.remove(rafTicker);
        lenis.destroy();
      }
      ScrollTrigger.refresh();
    };
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = "Please enter a valid email.";
    if (form.message.trim().length < 10) nextErrors.message = "Please enter at least 10 characters.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) setSubmitted(true);
  };

  const openPortrait = () => {
    if (portraitOpen) return;
    const state = Flip.getState("[data-flip-id='portrait']", { props: "borderRadius,filter" });
    setPortraitOpen(true);
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => {
      Flip.from(state, {
        targets: "[data-flip-id='portrait'].portrait-overlay-image",
        duration: 0.75,
        scale: true,
        ease: "power3.inOut",
      });
    });
  };

  const closePortrait = () => {
    if (!portraitOpen) return;
    const state = Flip.getState("[data-flip-id='portrait']", { props: "borderRadius,filter" });
    setPortraitOpen(false);
    document.body.style.overflow = "";
    requestAnimationFrame(() => {
      Flip.from(state, {
        targets: "[data-flip-id='portrait'].hero-portrait-image",
        duration: 0.65,
        scale: true,
        ease: "power3.inOut",
      });
    });
  };

  useEffect(() => {
    if (!portraitOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") closePortrait();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [portraitOpen]);

  return (
    <main id="home" className="portfolio-page" ref={pageRef}>
      <div className="scanlines" />
      <div className="cursor-spotlight" aria-hidden="true" />
      <div className="ambient-particles" aria-hidden="true">
        {Array.from({ length: 14 }, (_, index) => <span key={index} />)}
      </div>
      <Navigation />

      <section className="hero-panel" aria-label="Introduction">
        <div className="hero-copy">
          <p className="eyebrow">HELLO, I'M</p>
          <h1>ADHIK D SHETTY</h1>
          <p className="role-line">Technology Enthusiast | Innovator | Leader | Lifelong Learner</p>
          <p className="intro">Technology. Innovation. Leadership.</p>
          <div className="hero-actions">
            <a className="primary-button" href="#projects">PORTFOLIO OF WORK <ArrowUpRight size={14} /></a>
            <a className="secondary-button" href="#contact">GET IN TOUCH</a>
          </div>
        </div>

        <div className="portrait-stage">
          <div className="portrait-glow" />
          <div className="portrait-ring ring-one" />
          <div className="portrait-ring ring-two" />
          <button
            ref={portraitTriggerRef}
            className="portrait-trigger"
            type="button"
            aria-label="Expand portrait"
            aria-haspopup="dialog"
            onClick={openPortrait}
          >
            <img
              className="hero-portrait-image"
              data-flip-id="portrait"
              src={heroPortrait}
              alt="Portrait of Adhik D Shetty"
            />
          </button>
          <div className="light-streak streak-one" />
          <div className="light-streak streak-two" />
        </div>

        <div className="hud hud-left">SYS_01 / ONLINE</div>
        <div className="hud hud-right">MANGALORE, IN <span className="hud-dot" /></div>
        <a className="hero-footer" href="#about">SCROLL TO EXPLORE <span className="footer-line" /> 2026</a>
      </section>

      <section id="about" className="content-section reveal">
        <SectionHeading
          kicker="01 / ABOUT"
          title="Not defined by one skill, but driven by"
          accent="ENDLESS POSSIBILITIES."
        />
        <div className="about-grid">
          <div className="personal-card">
            <p className="eyebrow">MY JOURNEY</p>
            <p>I'm Adhik D Shetty, currently pursuing my MCA at St Aloysius (Deemed to be University), AIMIT Centre, Beeri, after completing my BCA with a CGPA of 8.33. I'm passionate about technology, innovation and exploring how Software, AI and Cloud Computing can turn ambitious ideas into meaningful solutions.</p>
            <p>Beyond technology, my NCC journey has shaped me into a disciplined leader with a strong sense of responsibility, teamwork and determination. From national-level experiences to hackathons and innovative projects, I thrive on challenges, embrace continuous learning and believe in pushing beyond boundaries.</p>
          </div>
          <div className="about-visual">
            <img className="professional-photo" src={professionalPhoto} alt="Adhik D Shetty" />
            <p className="eyebrow highlights-label">HIGHLIGHTS</p>
            <div className="milestone-grid">
              <div><strong>8.33</strong><span>BCA CGPA</span></div>
              <div><strong>MCA</strong><span>Currently pursuing</span></div>
              <div><strong>SIH</strong><span>2026 university selection</span></div>
              <div><strong>NCC</strong><span>Republic Day Camp</span></div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="content-section reveal">
        <SectionHeading kicker="02 / SKILLS" title="Tools I" accent="work with." />
        <div className="accordion-list">
          {skillGroups.map((group, index) => (
            <article className={`accordion-item ${openSkills === index ? "open" : ""}`} key={group.title}>
              <button type="button" onClick={() => setOpenSkills(openSkills === index ? -1 : index)}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{group.title}</strong>
                <ChevronDown size={18} />
              </button>
              <div className="accordion-content">
                {group.items.map((item) => <span key={item}>{item}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="content-section reveal">
        <SectionHeading kicker="03 / PROJECTS" title="Projects as" accent="case studies." />
        <div className="accordion-list project-list">
          {projects.map((project, index) => (
            <article className={`project-case ${openProject === index ? "open" : ""}`} key={project.number}>
              <button type="button" onClick={() => setOpenProject(openProject === index ? -1 : index)}>
                <span className="project-number">{project.number}</span>
                <div><small>{project.label}</small><strong>{project.title}</strong></div>
                <ChevronDown size={18} />
              </button>
              <div className="project-detail">
                <p>{project.summary}</p>
                <ul>{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                <div className="project-tags">{project.stack.map((tag) => <b key={tag}>{tag}</b>)}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="achievements" className="content-section reveal">
        <SectionHeading kicker="04 / ACHIEVEMENTS" title="Recognition" accent="along the way." />
        <div className="card-grid achievement-grid">
          {achievements.map((item) => (
            <article className="info-card" key={item.title}>
              <div className="card-meta"><span>{item.year}</span><small>{item.label}</small></div>
              <Award size={26} />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="leadership" className="content-section reveal">
        <SectionHeading kicker="05 / LEADERSHIP" title="Beyond" accent="academics." />
        <div className="leadership-layout">
          <div className="card-grid leadership-grid">
            {leadership.map(({ icon: Icon, title, text }) => (
              <article className="info-card" key={title}>
                <Icon size={24} />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <aside className="strength-card">
            <p className="eyebrow">PERSONAL STRENGTHS</p>
            {["Team coordination", "Problem-solving", "Communication", "Adaptability", "Responsibility", "Continuous learning"].map((item) => <span key={item}>{item}</span>)}
          </aside>
        </div>
      </section>

      <section id="education" className="content-section reveal">
        <SectionHeading kicker="06 / EDUCATION" title="Academic" accent="foundation." />
        <div className="timeline">
          <article>
            <span className="timeline-dot" />
            <small>CURRENT</small>
            <h3>Master of Computer Applications</h3>
            <p>St Aloysius (Deemed to be University), AIMIT Centre, Beeri — 1st semester</p>
          </article>
          <article>
            <span className="timeline-dot" />
            <small>2026</small>
            <h3>Bachelor of Computer Applications</h3>
            <p>St Aloysius (Deemed to be University), Mangaluru — CGPA 8.33</p>
          </article>
          <article>
            <span className="timeline-dot" />
            <small>2023</small>
            <h3>Pre-University Course (PUC)</h3>
            <p>Sri Rama PU College, Kalladka · Commerce (CS) · 93.17%</p>
          </article>
        </div>
      </section>

      <section id="exploring" className="content-section reveal">
        <SectionHeading kicker="07 / EXPLORING" title="Always Learning." accent="Always Evolving." />
        <div className="interest-grid">
          {interests.map(({ title, icon: Icon }, index) => (
            <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><Icon className="interest-icon" size={28} strokeWidth={1.5} /><h3>{title}</h3></article>
          ))}
        </div>
      </section>

      <section className="statement-section">
        <p>Curiosity Drives Innovation.</p>
        <p>Discipline Builds Excellence.</p>
      </section>

      <section id="contact" className="content-section contact-section reveal">
        <SectionHeading kicker="08 / CONTACT" title="Have an Idea?" accent="Let’s Connect." />
        <div className="contact-grid">
          <aside className="contact-details">
            <p>Send a project idea, collaboration opportunity or just say hello.</p>
            <a href="mailto:dineshpachikodi13@gmail.com"><Mail size={18} /><span>Email address<br /><b>dineshpachikodi13@gmail.com</b></span></a>
            <a href="https://www.linkedin.com/in/adhik-d-shetty-2jul2005" target="_blank" rel="noreferrer"><Linkedin size={18} /><span>LinkedIn<br /><b>Adhik D Shetty</b></span></a>
            <a href="https://github.com/adhikshetty" target="_blank" rel="noreferrer"><Github size={18} /><span>GitHub<br /><b>adhikshetty</b></span></a>
            <a href="https://www.instagram.com/adhikshetty/" target="_blank" rel="noreferrer"><Instagram size={18} /><span>Instagram<br /><b>@adhikshetty</b></span></a>
            <p className="location">BANTWAL, KARNATAKA, INDIA</p>
          </aside>
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            {submitted ? (
              <div className="form-success">Thank you. Your message has been validated and is ready to send once email delivery is configured.</div>
            ) : (
              <>
                <label>Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></label>
                {errors.name && <span className="form-error">{errors.name}</span>}
                <label>Email<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" /></label>
                {errors.email && <span className="form-error">{errors.email}</span>}
                <label>Message<textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell me about your idea" rows="5" /></label>
                {errors.message && <span className="form-error">{errors.message}</span>}
                <button className={`primary-button ${isFormComplete ? "form-ready" : ""}`} type="submit">SEND MESSAGE <ArrowUpRight size={14} /></button>
              </>
            )}
          </form>
        </div>
      </section>

      <footer className="site-footer">
        <strong>I AM MORE THAN <em>WHAT YOU SEE</em></strong>
        <a href="#home" aria-label="Back to top"><ArrowDown size={16} /></a>
      </footer>

      {portraitOpen && (
        <div className="portrait-overlay" role="dialog" aria-modal="true" aria-label="Expanded portrait">
          <button className="portrait-backdrop" type="button" aria-label="Close expanded portrait" onClick={closePortrait} />
          <div className="portrait-overlay-frame">
            <div className="portrait-overlay-glow" />
            <img
              className="portrait-overlay-image"
              data-flip-id="portrait"
              src={heroPortrait}
              alt="Portrait of Adhik D Shetty"
            />
          </div>
          <button className="portrait-close" type="button" aria-label="Close portrait" onClick={closePortrait}>
            <X size={20} />
          </button>
        </div>
      )}
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
