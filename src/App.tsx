import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  BriefcaseBusiness,
  Cloud,
  Layers,
  Send,
  Download,
  Sun,
  Moon,
  Menu,
  X,
  Copy,
  Mail,
  Phone,
  MapPin,
  House,
  ArrowUp,
} from "lucide-react";
import { siGithub } from "simple-icons";
import { profile, core, projects, jobs, degrees } from "./data";
import { Logo, Ribbon, Skills } from "./Tech";
import Console from "./Console";
import Projects from "./Projects";
const links = [
  "Home",
  "About",
  "Experience",
  "Tech Stack",
  "Projects",
  "Education",
  "Contact",
];
const slug = (name: string) => name.toLowerCase().replace(" ", "-");
import pdf from "./Sumanta_Samanta_DevOps_SRE_Resume.pdf?url";
const mobile = profile.mobile;
const client = profile.client;
function Resume() {
  return pdf ? (
    <a
      className="resume"
      download="Sumanta_Samanta_DevOps_SRE_Resume.pdf"
      href={pdf}
    >
      <Download />
      Download Resume
    </a>
  ) : null;
}
function Social() {
  return (
    <div className="social">
      <a href={profile.linkedin}>
        <strong>in</strong>LinkedIn
      </a>
      <a href={profile.github}>
        <svg
          width="18"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d={siGithub.path} />
        </svg>
        GitHub
      </a>
    </div>
  );
}
function Header() {
  const [open, set] = useState(false);
  const [active, select] = useState("Home");
  const [dark, theme] = useState(() => {
    try {
      return localStorage.oliveMode !== "light";
    } catch {
      return true;
    }
  });
  const toggle = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll();
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try {
      localStorage.oliveMode = dark ? "dark" : "light";
    } catch {
      /* Optional preference */
    }
  }, [dark]);
  useEffect(() => {
    function track() {
      const current = links
        .filter(
          (l) =>
            (document.getElementById(slug(l))?.getBoundingClientRect().top ??
              Infinity) <
            innerHeight * 0.3,
        )
        .pop();
      select(
        innerHeight + scrollY >= document.documentElement.scrollHeight - 2
          ? "Contact"
          : (current ?? "Home"),
      );
    }
    track();
    window.addEventListener("scroll", track);
    return () => window.removeEventListener("scroll", track);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(false);
      }}
    >
      <div className="shell top">
        <a className="brand" href="#home" onClick={() => set(false)}>
          <b>
            SS<span>.</span>
          </b>
          {profile.name}
        </a>
        <button
          ref={toggle}
          className="menu"
          aria-label="Navigation"
          aria-controls="links"
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="links"
          className={open ? "open" : ""}
          onClick={() => set(false)}
        >
          {links.map((l) => (
            <a
              key={l}
              aria-current={active === l ? "location" : undefined}
              href={"#" + slug(l)}
            >
              {l}
            </a>
          ))}
          <Resume />
        </nav>
        <button
          aria-label={dark ? "Light mode" : "Dark mode"}
          onClick={() => theme(!dark)}
        >
          {dark ? <Sun /> : <Moon />}
        </button>
        <a className="talk" href="#contact" onClick={() => set(false)}>
          Let’s Talk <Send />
        </a>
      </div>
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
    </header>
  );
}
function Hero() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      entry.target.classList.toggle("away", !entry.isIntersecting),
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <section id="home" ref={ref}>
      <div className="shell split">
        <div className="intro">
          <span className="status">Open to Opportunities</span>
          <h1>
            DevOps &amp; SRE <span>Engineer</span>
          </h1>
          <p>
            I’m {profile.name}, a DevOps and Site Reliability Engineer with{" "}
            {profile.years} years of experience in{" "}
            <strong>AWS, Kubernetes, CI/CD</strong> and Terraform. I automate
            infrastructure and troubleshoot services from deployment through
            recovery.
          </p>
          <div className="actions">
            <a className="primary" href="#projects">
              View Projects <ArrowRight />
            </a>
            <Resume />
            <a href="#contact">
              <Send />
              Contact Me
            </a>
          </div>
          <Social />
          <div className="metrics">
            {(
              [
                [BriefcaseBusiness, profile.years, "Years Experience"],
                [Cloud, core.length, "Core Technologies"],
                [Layers, projects.length, "Featured Projects"],
              ] as const
            ).map(([Icon, n, label]) => (
              <div key={String(label)}>
                {<Icon />}
                <strong>{String(n)}</strong>
                <span>{String(label)}</span>
              </div>
            ))}
          </div>
        </div>
        <div
          className="portrait"
          onPointerMove={(e) => {
            if (!reduced && e.pointerType === "mouse") {
              const r = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty(
                "--x",
                ((e.clientX - r.left) / r.width - 0.5) * 14 + "px",
              );
            }
          }}
        >
          <div className="orbit backOrbit" />
          <div className="glyphs" aria-hidden="true">
            {["</>", "IaC", "$_", "YML"].map((symbol) => (
              <b key={symbol}>{symbol}</b>
            ))}
          </div>
          <img
            className="photo"
            src="/sumanta-1200.webp"
            srcSet="/sumanta-640.webp 640w, /sumanta-1200.webp 1200w"
            sizes="(max-width: 850px) 90vw, 43vw"
            fetchPriority="high"
            alt="Sumanta Samanta wearing glasses and a dark suit"
          />
          <div className="orbitMask">
            <div className="orbit" />
          </div>
          {[
            "AWS",
            "Kubernetes",
            "Docker",
            "Terraform",
            "Jenkins",
            "Grafana",
          ].map((name, i) => (
            <span key={name} title={name} style={{ animationDelay: -i + "s" }}>
              <Logo name={name} />
            </span>
          ))}
        </div>
      </div>
      <Ribbon />
    </section>
  );
}
function Section({ name, children }: { name: string; children: ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <section id={slug(name)} className="section">
      <div className="shell">
        <motion.h2
          initial={false}
          whileInView={reduced ? undefined : { y: [10, 0], opacity: [0.65, 1] }}
          viewport={{ once: true }}
        >
          {name}
        </motion.h2>
        {children}
      </div>
    </section>
  );
}
function Contact() {
  const [message, set] = useState("");
  return (
    <Section name="Contact">
      <p>Open to DevOps and SRE opportunities across India.</p>
      <address className="contactGrid">
        <a href={"mailto:" + profile.email}>
          <Mail />
          <span>
            <small>Email</small>
            {profile.email}
          </span>
        </a>
        {mobile && (
          <a href={"tel:" + mobile.replace(/[^+0-9]/g, "")}>
            <Phone />
            <span>
              <small>Mobile</small>
              {mobile}
            </span>
          </a>
        )}
        <div>
          <MapPin />
          <span>
            <small>Current location</small>
            {profile.location}
          </span>
        </div>
        <div>
          <House />
          <span>
            <small>Hometown</small>
            {profile.hometown}
          </span>
        </div>
      </address>
      <div className="actions">
        <button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(profile.email);
              set("Email copied");
            } catch {
              set("Select the email address to copy it manually.");
            }
          }}
        >
          <Copy />
          Copy email
        </button>
        <Resume />
      </div>
      <span role="status">{message}</span>
      <Social />
    </Section>
  );
}
export default function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Section name="About">
          <div className="about">
            <div>
              <h3>From deployments to incident response</h3>
              <p>
                I work in Bengaluru, supporting Kubernetes workloads and
                investigating alerts. When a service fails, I look at recent
                deployments, pod events and metrics together before deciding
                what to change.
              </p>
              <p>
                I’m particularly interested in using infrastructure as code and
                GitOps to make releases easier to repeat and easier to diagnose.
              </p>
            </div>
            <Console />
          </div>
        </Section>
        <Section name="Experience">
          <div className="timeline">
            {jobs.map((j) => (
              <article key={j.role}>
                <small>
                  {j.dates} · {j.location}
                </small>
                <h3>{j.role}</h3>
                <strong>{j.company}</strong>
                {j === jobs[0] && client && (
                  <span className="client">Client · {client}</span>
                )}
                <p>{j.summary}</p>
                {!!j.details.length && (
                  <details>
                    <summary>Responsibilities</summary>
                    <ul>
                      {j.details.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </details>
                )}
              </article>
            ))}
          </div>
        </Section>
        <Section name="Tech Stack">
          <Skills />
        </Section>
        <Section name="Projects">
          <Projects />
        </Section>
        <Section name="Education">
          <div className="cards">
            {degrees.map(([name, school, result]) => (
              <article key={name}>
                <h3>{name}</h3>
                {school}
                <p>{result}</p>
              </article>
            ))}
          </div>
        </Section>
        <Contact />
      </main>
      <footer>
        <div className="shell">
          © {profile.name}
          <a href="#home">
            Back to top <ArrowUp />
          </a>
        </div>
      </footer>
    </>
  );
}
