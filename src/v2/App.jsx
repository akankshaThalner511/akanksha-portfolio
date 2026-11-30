import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useInView, useScroll, useSpring } from "framer-motion";
import {
  FiArrowRight, FiArrowUp, FiArrowUpRight, FiChevronDown, FiCode, FiDatabase, FiDownload,
  FiExternalLink, FiGithub, FiLayers, FiLinkedin, FiMail, FiMapPin, FiMenu, FiPhone, FiPlay, FiTrendingUp, FiX, FiYoutube,
} from "react-icons/fi";
import "./styles.css";
import heroPhoto from "../assets/hero-photo.jpg";
import Demo from "./Demo";
import {
  about, achievements, education, experiences, heroFocus, profile, projects, skillGroups, training, youtube,
} from "./data";

const NAV = [
  ["About", "about"],
  ["Experience", "experience"],
  ["Projects", "projects"],
  ["Videos", "videos"],
  ["Skills", "skills"],
  ["Education", "education"],
  ["Contact", "contact"],
];

const ease = [0.2, 0.8, 0.2, 1];
const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, ease, delay: i * 0.08 } }),
};

function Reveal({ as = "div", i = 0, className, children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={reveal} custom={i} initial="hidden" whileInView="show"
      viewport={{ once: true, amount: 0.2 }} {...rest}>
      {children}
    </Tag>
  );
}

function SectionHead({ index, eyebrow, title, intro }) {
  return (
    <div className="sectionHead">
      <Reveal as="p" className="eyebrow"><span className="eyebrowIndex">{index}</span>{eyebrow}</Reveal>
      <Reveal as="h2" i={1} className="sectionTitle">{title}</Reveal>
      {intro && <Reveal as="p" i={2} className="sectionIntro">{intro}</Reveal>}
    </div>
  );
}

/* ---------- small pieces ---------- */
function CountUp({ value, decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(value); return; }
    let raf, start;
    const step = (t) => {
      if (start === undefined) start = t;
      const p = Math.min(1, (t - start) / 1100);
      setN(value * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);
  return <span ref={ref}>{n.toFixed(decimals)}</span>;
}

function RotatingWord({ words }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((v) => (v + 1) % words.length), 2200);
    return () => clearInterval(id);
  }, [words.length]);
  return (
    <span className="rotator" aria-live="off">
      <AnimatePresence mode="wait">
        <motion.span key={words[i]} className="rotatorWord"
          initial={{ y: "70%", opacity: 0 }} animate={{ y: "0%", opacity: 1 }} exit={{ y: "-70%", opacity: 0 }}
          transition={{ duration: 0.45, ease }}>
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const highlightIcon = { code: <FiCode />, layers: <FiLayers />, database: <FiDatabase />, trending: <FiTrendingUp /> };

/* ---------- navigation ---------- */
function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    NAV.forEach(([, id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className={`nav ${scrolled ? "navScrolled" : ""} ${open ? "navOpen" : ""}`}>
      <div className="wrap navInner">
        <a href="#home" className="brand" onClick={() => setOpen(false)} aria-label="Akanksha Thalner — home">
          <span className="brandMark">AT</span>
          <span className="brandName">Akanksha Thalner</span>
        </a>
        <nav id="site-menu" className="navLinks" aria-label="Main">
          {NAV.map(([label, id]) => (
            <a key={id} href={`#${id}`} className={active === id ? "isActive" : ""} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="btn btnDark navResume" href={profile.resume} download onClick={() => setOpen(false)}>
            <FiDownload /> Resume
          </a>
        </nav>
        <button className="menuBtn" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}
          aria-controls="site-menu" onClick={() => setOpen((v) => !v)}>
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  );
}

/* ---------- hero ---------- */
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="wrap heroGrid">
        <div className="heroCopy">
          <motion.p className="heroStatus" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
            <span className="pulseDot" /> Open to new opportunities · {profile.location}
          </motion.p>

          <h1 className="heroName">
            <motion.span initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.1 }}>
              {profile.firstName}
            </motion.span>
            <motion.span initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.22 }}>
              <em>{profile.lastName}</em><span className="accentDot">.</span>
            </motion.span>
          </h1>

          <motion.p className="heroRole" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.4 }}>
            {profile.role} — working with <RotatingWord words={heroFocus} />
          </motion.p>

          <motion.p className="heroLead" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.5 }}>
            {profile.tagline}
          </motion.p>

          <motion.div className="heroCtas" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.6 }}>
            <a className="btn btnDark" href="#projects">View my work <FiArrowRight /></a>
            <a className="btn btnGhost" href={profile.resume} download><FiDownload /> Download resume</a>
          </motion.div>

          <motion.div className="heroSocial" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.75 }}>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
            <a href={profile.youtube} target="_blank" rel="noreferrer" aria-label="YouTube channel"><FiYoutube /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><FiMail /></a>
          </motion.div>
        </div>

        <motion.div className="heroVisual" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease, delay: 0.15 }}>
          <div className="heroFrame">
            <img src={heroPhoto} alt="Akanksha Thalner at her desk" width="1400" height="932" fetchpriority="high" />
          </div>
          <motion.div className="floatCard floatCardTop" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease, delay: 0.8 }}>
            <span className="floatLabel">Currently</span>
            <strong>{experiences[0].role}</strong>
            <span>{experiences[0].company}</span>
          </motion.div>
          <motion.div className="floatCard floatCardBottom" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease, delay: 0.95 }}>
            <span className="floatIcon">☕</span>
            <span><strong>Java · Spring Boot</strong><span>Backend focused</span></span>
          </motion.div>
        </motion.div>
      </div>

      <div className="wrap">
        <motion.ul className="focusStrip" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.85 }}
          aria-label="Core focus areas">
          {["Java", "Spring Boot", "Microservices", "REST APIs", "MySQL · PostgreSQL", "Redis", "React JS", "Docker"].map((t) => <li key={t}>{t}</li>)}
        </motion.ul>
      </div>
    </section>
  );
}

/* ---------- about ---------- */
function About() {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <SectionHead index="01" eyebrow="About me" title={about.title} />
        <div className="aboutGrid">
          <div className="aboutText">
            {about.paragraphs.map((p, i) => (
              <Reveal as="p" i={i} key={i} className={i === 0 ? "lead" : ""}>{p}</Reveal>
            ))}
          </div>
          <div className="highlightGrid">
            {about.highlights.map((h, i) => (
              <Reveal key={h.title} i={i} className="highlight card">
                <span className="highlightIcon">{highlightIcon[h.icon]}</span>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- experience ---------- */
function ExperienceItem({ item, i }) {
  const [open, setOpen] = useState(i === 0);
  return (
    <Reveal as="article" i={0} className={`job ${item.current ? "jobCurrent" : ""}`}>
      <div className="jobWhen">
        <span className="jobPeriod">{item.period}</span>
        <span className="jobType">{item.type}</span>
      </div>
      <div className="jobMarker" aria-hidden="true"><span /></div>
      <div className="jobBody card">
        <div className="jobTop">
          <div>
            <h3>{item.role}</h3>
            <p className="jobCompany">{item.company} <span>·</span> <FiMapPin /> {item.location}</p>
          </div>
          <span className={`chip ${item.current ? "chipLive" : ""}`}>{item.current && <span className="pulseDot" />}{item.tag}</span>
        </div>
        <p className="jobSummary">{item.summary}</p>
        <ul className="tags">{item.tech.map((t) => <li key={t}>{t}</li>)}</ul>
        <button className="detailsBtn" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {open ? "Hide" : "Show"} key responsibilities <FiChevronDown className={open ? "flip" : ""} />
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.ul className="points" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease }}>
              {item.points.map((p) => <li key={p}>{p}</li>)}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  );
}

function Experience() {
  return (
    <section className="section sectionTint" id="experience">
      <div className="wrap">
        <SectionHead index="02" eyebrow="Experience & internship" title="Professional journey"
          intro="Backend development work, real-time project involvement and continuous growth as a Java Full Stack Developer." />
        <div className="timeline">
          {experiences.map((item, i) => <ExperienceItem key={item.role + item.period} item={item} i={i} />)}
        </div>
      </div>
    </section>
  );
}

/* ---------- projects (each with a video-style demo) ---------- */
function ProjectShowcase({ p, i }) {
  const [open, setOpen] = useState(false);
  const flip = i % 2 === 1;
  return (
    <article className={`showcase ${flip ? "showcaseFlip" : ""}`}>
      <motion.div className="showcaseMedia"
        initial={{ opacity: 0, x: flip ? 60 : -60, rotate: flip ? 1.5 : -1.5 }}
        whileInView={{ opacity: 1, x: 0, rotate: 0 }} viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease }}>
        <Demo demo={p.demo} title={p.title} />
      </motion.div>
      <div className="showcaseBody">
        <Reveal as="p" className="showcaseNo"><span>{String(i + 1).padStart(2, "0")}</span>{p.category}</Reveal>
        <Reveal as="h3" i={1}>{p.title}</Reveal>
        <Reveal i={2} className="showcaseChips">
          <span className={`chip ${p.live ? "chipLive" : ""}`}>{p.live && <span className="pulseDot" />}{p.status}</span>
        </Reveal>
        <Reveal as="p" i={2} className="projectDesc">{p.description}</Reveal>
        <Reveal i={3}><ul className="tags">{p.stack.map((t) => <li key={t}>{t}</li>)}</ul></Reveal>
        <AnimatePresence initial={false}>
          {open && (
            <motion.ul className="points" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease }}>
              {p.points.map((x) => <li key={x}>{x}</li>)}
            </motion.ul>
          )}
        </AnimatePresence>
        <Reveal i={4} className="projectActions">
          <button className="detailsBtn" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            {open ? "Hide highlights" : "Key highlights"} <FiChevronDown className={open ? "flip" : ""} />
          </button>
          <span className="projectLinks">
            {p.liveUrl && <a className="btn btnDark btnSm" href={p.liveUrl} target="_blank" rel="noreferrer">Visit live site <FiExternalLink /></a>}
            {p.link && <a className="linkArrow" href={p.link} target="_blank" rel="noreferrer"><FiGithub /> View code <FiArrowUpRight /></a>}
            {!p.link && !p.liveUrl && <span className="muted small">Enterprise project · code private</span>}
          </span>
        </Reveal>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section className="section" id="projects">
      <div className="wrap">
        <SectionHead index="03" eyebrow="Selected work" title="Projects in action"
          intro="Every project plays a short auto demo — enterprise platforms, microservices, secure portals, payment flows and a live website." />
        <div className="showcaseList">
          {projects.map((p, i) => <ProjectShowcase key={p.title} p={p} i={i} />)}
        </div>
      </div>
    </section>
  );
}

/* ---------- YouTube ---------- */
function VideoCard({ v, featured }) {
  const [playing, setPlaying] = useState(false);
  const thumb = `https://i.ytimg.com/vi/${v.id}/${featured ? "hqdefault" : "mqdefault"}.jpg`;
  return (
    <Reveal as="article" className={`yt card ${featured ? "ytFeatured" : ""}`}>
      <div className="ytMedia">
        {playing ? (
          <iframe src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`} title={v.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
        ) : (
          <button type="button" className="ytPoster" onClick={() => setPlaying(true)} aria-label={`Play: ${v.title}`}>
            <img src={thumb} alt="" loading="lazy" />
            <span className="ytPlay"><FiPlay /></span>
            <span className="ytLen">{v.length}</span>
          </button>
        )}
      </div>
      <div className="ytBody">
        <h3>{v.title}</h3>
        <a className="linkArrow small" href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noreferrer">Watch on YouTube <FiArrowUpRight /></a>
      </div>
    </Reveal>
  );
}

function Videos() {
  const [first, ...rest] = youtube.videos;
  return (
    <section className="section sectionTint" id="videos">
      <div className="wrap">
        <div className="ytHead">
          <SectionHead index="04" eyebrow="YouTube channel" title="I teach what I build" intro={youtube.intro} />
          <Reveal className="ytChannel">
            <a className="btn btnYt" href={youtube.channel} target="_blank" rel="noreferrer"><FiYoutube /> {profile.youtubeHandle} — Subscribe</a>
          </Reveal>
        </div>
        <div className="ytGrid">
          <VideoCard v={first} featured />
          <div className="ytList">{rest.map((v) => <VideoCard key={v.id} v={v} />)}</div>
        </div>
      </div>
    </section>
  );
}

/* ---------- skills ---------- */
function Skills() {
  return (
    <section className="section" id="skills">
      <div className="wrap">
        <SectionHead index="05" eyebrow="Technical toolkit" title="Skills & tools"
          intro="Focused on Java backend development, Spring Boot REST APIs, secure application design and database-driven systems." />
        <div className="skillGrid">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} i={i} className={`skillGroup card ${i === 3 ? "skillGroupWide" : ""}`}>
              <h3>{g.title}</h3>
              <ul className="skillList">
                {g.items.map(([name, src]) => (
                  <li key={name}>
                    {src ? <img src={src} alt="" loading="lazy" width="20" height="20" /> : <span className="skillDot" />}
                    {name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- education ---------- */
function Education() {
  return (
    <section className="section sectionTint" id="education">
      <div className="wrap">
        <SectionHead index="06" eyebrow="Education & recognition" title="Learning foundation" />
        <div className="eduGrid">
          <Reveal className="eduCard card">
            <p className="eduLabel">Academic qualification</p>
            <h3>{education.degree}</h3>
            <p className="muted">{education.institute}</p>
            <div className="eduMeta">
              <span>{education.year}</span>
              <span className="eduCgpa"><strong><CountUp value={Number(education.cgpa)} decimals={2} /></strong> / 10 CGPA</span>
            </div>
            <p>{education.highlight}</p>
          </Reveal>
          <Reveal i={1} className="eduCard card">
            <p className="eduLabel">Training</p>
            <h3>{training.title}</h3>
            <a className="linkArrow" href={training.link} target="_blank" rel="noreferrer">{training.institute} <FiArrowUpRight /></a>
            <div className="eduMeta"><span>{training.location}</span><span>Hands-on training</span></div>
            <p>{training.details}</p>
          </Reveal>
        </div>
        <div className="achieveGrid">
          {achievements.map((a, i) => (
            <Reveal key={a.title} i={i} className="achieve card">
              <span className="achieveNo">{String(i + 1).padStart(2, "0")}</span>
              <p className="eduLabel">{a.event}</p>
              <h3>{a.title}</h3>
              <p>{a.details}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- contact ---------- */
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact - ${form.name.trim() || "New Message"}`);
    const body = encodeURIComponent(`Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\nMessage:\n${form.message.trim()}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };
  const links = [
    [<FiMail />, "Email", profile.email, `mailto:${profile.email}`],
    [<FiPhone />, "Phone", profile.phone, profile.phoneHref],
    [<FiLinkedin />, "LinkedIn", profile.linkedinHandle, profile.linkedin],
    [<FiGithub />, "GitHub", profile.githubHandle, profile.github],
    [<FiYoutube />, "YouTube", profile.youtubeHandle, profile.youtube],
    [<FiMapPin />, "Location", profile.location, profile.maps],
  ];
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <Reveal as="p" className="eyebrow eyebrowLight"><span className="eyebrowIndex">07</span>Contact</Reveal>
        <Reveal as="h2" i={1} className="contactTitle">Let’s build something <em>meaningful</em> together.</Reveal>
        <Reveal as="p" i={2} className="contactIntro">
          I am open to {profile.openTo.slice(0, -1).join(", ")} and {profile.openTo.at(-1)} opportunities.
        </Reveal>

        <div className="contactGrid">
          <Reveal className="contactLinks">
            {links.map(([ic, label, value, href]) => (
              <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}>
                <span className="contactIcon">{ic}</span>
                <span><small>{label}</small><strong>{value}</strong></span>
                <FiArrowUpRight className="contactArrow" />
              </a>
            ))}
            <a className="btn btnLight contactResume" href={profile.resume} download><FiDownload /> Download resume</a>
          </Reveal>

          <Reveal as="form" i={1} className="contactForm" onSubmit={submit}>
            <div className="formRow">
              <label>Your name<input name="name" value={form.name} onChange={change} required placeholder="Enter your name" autoComplete="name" /></label>
              <label>Your email<input type="email" name="email" value={form.email} onChange={change} required placeholder="you@company.com" autoComplete="email" /></label>
            </div>
            <label>Message<textarea name="message" rows="5" value={form.message} onChange={change} required placeholder="Tell me about the role or project" /></label>
            <button className="btn btnAccent" type="submit">Send message <FiArrowRight /></button>
            <p className="formNote">Opens your email app with the message ready to send.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footerInner">
        <span>© {new Date().getFullYear()} {profile.name}. Built with React & Vite.</span>
        <div className="footerLinks">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
          <a href={profile.youtube} target="_blank" rel="noreferrer" aria-label="YouTube"><FiYoutube /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><FiMail /></a>
        </div>
      </div>
    </footer>
  );
}

function ScrollUi() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />
      <button className={`toTop ${show ? "isShown" : ""}`} aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><FiArrowUp /></button>
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#about">Skip to content</a>
      <ScrollUi />
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Videos />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
