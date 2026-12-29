import { lazy, Suspense, useEffect, useRef, type CSSProperties, type MouseEvent, type ReactNode } from 'react';

// Lazy-loaded so three.js ships in its own chunk and hero text paints first.
const HeroScene = lazy(() => import('./components/HeroScene'));

const LINKS = {
  github: 'https://github.com/aabiskarregmi',
  linkedin: 'https://www.linkedin.com/in/aabiskarregmi',
  instagram: 'https://www.instagram.com/aabiskar_._regmi',
  email: 'mailto:aabiskarregmi3@gmail.com',
  dhruva: 'https://dhruvatech.com.np/',
};

function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function TiltCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);

  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--tilt-x', `${(-y * 7).toFixed(2)}deg`);
    el.style.setProperty('--tilt-y', `${(x * 9).toFixed(2)}deg`);
    el.style.setProperty('--glow-x', `${((x + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty('--glow-y', `${((y + 0.5) * 100).toFixed(1)}%`);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <div ref={ref} className={`tilt-card ${className}`} onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
    </div>
  );
}

type Project = {
  index: string;
  name: string;
  kind: string;
  summary: string;
  points: string[];
  stack: string[];
  href: string;
  accent: string;
  image?: string;
  imageAlt?: string;
};

const PROJECTS: Project[] = [
  {
    index: '01',
    name: 'SafeTronics — Smart Safety Helmet',
    kind: 'Industrial IoT · Worker safety',
    summary:
      'An ESP32 smart helmet that watches over industrial workers in real time — vitals, body temperature and falls — and alerts supervisors before a bad moment becomes an emergency.',
    points: [
      'Heart rate and SpO₂ sensing (MAX30102) with body-temperature monitoring (MLX90614)',
      'Fall detection with SOS alerts from MPU-9250 motion sensing',
      'Real-time WebSocket supervisor dashboard with colour-coded alerts and factory zones',
      'MySQL health history for trends and incident review — under $50 per helmet unit',
    ],
    stack: ['ESP32', 'MAX30102', 'MLX90614', 'MPU-9250', 'WebSocket', 'Node.js', 'MySQL'],
    href: 'https://github.com/aabiskarregmi/safetronics',
    accent: '#f59e0b',
  },
  {
    index: '02',
    name: 'Smart Home Automation & Energy Monitoring',
    kind: 'Smart home · Embedded + mobile',
    summary:
      'A complete home control system — a Flutter app, ESP32 hardware and a realtime cloud backend — for switching household loads from anywhere and keeping an eye on how the home uses energy.',
    points: [
      'Real-time multi-room control of lights, refrigerator, air conditioning and main power',
      'Flutter app (Android & iOS) synced instantly through Firebase Realtime Database',
      'ESP32 running MicroPython drives the hardware layer, room by room',
      'Energy monitoring of household loads, so consumption is visible instead of guessed',
    ],
    stack: ['Flutter', 'ESP32', 'MicroPython', 'Firebase', 'Realtime Database'],
    href: 'https://github.com/aabiskarregmi/home_automation',
    accent: '#2dd4bf',
    image: '/projects/home-automation.jpg',
    imageAlt: 'ESP32 home-automation hardware controlling a lamp from a phone app',
  },
  {
    index: '03',
    name: 'Micromouse Robot',
    kind: 'Autonomous robotics · Award-winning',
    summary:
      'An award-winning autonomous maze-solving robot — custom electronics, precise motor control and pathfinding working together to explore a maze and find its centre.',
    points: [
      'Custom-designed PCB integrating sensing, drive and control',
      'PID control for accurate, repeatable high-speed movement',
      'Pathfinding logic that maps the maze and plans the route',
      'Built and programmed in C++ on Arduino-class hardware',
    ],
    stack: ['Arduino', 'C++', 'PID Control', 'Pathfinding', 'PCB Design'],
    href: 'https://github.com/aabiskarregmi/micromouse',
    accent: '#38bdf8',
    image: '/projects/micromouse.jpg',
    imageAlt: 'Micromouse robot with custom PCB, Arduino controller and sensor array',
  },
];

const SKILL_GROUPS = [
  {
    title: 'Embedded & IoT',
    items: ['ESP32 / ESP8266', 'Arduino', 'Sensor integration', 'PCB design', 'PID control', 'Motor drivers'],
  },
  {
    title: 'Robotics',
    items: ['Autonomous navigation', 'Pathfinding', 'Computer vision', 'Maze solving', 'Motion sensing'],
  },
  {
    title: 'Software',
    items: ['C / C++', 'Python', 'TypeScript / React', 'Flutter', 'Firebase', 'Node.js'],
  },
];

const TIMELINE = [
  {
    period: 'Present',
    role: 'Co-founder — Dhruva Tech',
    place: 'Pokhara, Nepal',
    detail:
      'Turning Pokhara’s e-waste into working products: robotics kits for students, upcycled tech decor and NFC products. Rewire. Reuse. Reimagine.',
  },
  {
    period: 'Mar 2025 — Present',
    role: 'Executive Member — Robotics Club, IOE WRC',
    place: 'Paschchimanchal Campus, Pokhara',
    detail: 'Leading robotics activities and mentoring junior builders in the campus robotics community.',
  },
  {
    period: '2025',
    role: 'Robotics Mentor — AAKAR Foundation',
    place: 'Pokhara, Nepal',
    detail: 'Teaching robotics and home automation to students through community programs.',
  },
  {
    period: 'Mar 2024 — Mar 2025',
    role: 'General Member — Robotics Club, IOE WRC',
    place: 'Paschchimanchal Campus, Pokhara',
    detail: 'Built the award-winning Micromouse robot and coordinated a 15-day Rainy Session robotics workshop.',
  },
];

function SectionHeading({ id, eyebrow, title, lead }: { id: string; eyebrow: string; title: string; lead?: string }) {
  return (
    <div className="section-heading" data-reveal>
      <p className="eyebrow">
        <span className="eyebrow-star" aria-hidden="true">✦</span> {eyebrow}
      </p>
      <h2 id={id}>{title}</h2>
      {lead ? <p className="section-lead">{lead}</p> : null}
    </div>
  );
}

export default function App() {
  useReveal();

  return (
    <div className="site">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Aabiskar Regmi — home">
          <span className="brand-star" aria-hidden="true">✦</span>
          <span>
            Aabiskar Regmi
            <small>Co-founder, Dhruva Tech</small>
          </span>
        </a>
        <nav aria-label="Primary">
          <a href="#dhruva">Dhruva Tech</a>
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a className="nav-cta" href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main">
        {/* ── Hero ─────────────────────────────────────────────── */}
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-fallback" aria-hidden="true" />
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
          <div className="hero-grid" aria-hidden="true" />
          <div className="container hero-content">
            <p className="hero-role" data-reveal>
              <span className="hero-role-star" aria-hidden="true">✦</span>
              Co-founder, Dhruva Tech
            </p>
            <h1 id="hero-title" data-reveal>
              Aabiskar Regmi
            </h1>
            <p className="hero-tagline" data-reveal>
              Rewire. Reuse. Reimagine. — at Dhruva Tech we turn Pokhara’s e-waste into robotics kits,
              upcycled tech decor and NFC products. I build intelligent systems: robotics, IoT and
              embedded engineering for real-world problems.
            </p>
            <p className="hero-meta" data-reveal>
              Computer Engineering, 8th semester · Paschchimanchal Campus (IOE, TU), Pokhara · Robotics &amp; IoT
            </p>
            <div className="hero-actions" data-reveal>
              <a className="button button-primary" href="#work">View flagship work</a>
              <a className="button button-ghost" href={LINKS.dhruva} target="_blank" rel="noreferrer">
                Visit Dhruva Tech ↗
              </a>
            </div>
            <ul className="hero-stats" data-reveal aria-label="Highlights">
              <li><strong>3</strong><span>flagship builds</span></li>
              <li><strong>&lt;$50</strong><span>per SafeTronics helmet</span></li>
              <li><strong>Pokhara</strong><span>Nepal · building locally</span></li>
            </ul>
          </div>
          <a className="scroll-cue" href="#dhruva" aria-label="Scroll to Dhruva Tech section">
            <span aria-hidden="true" />
          </a>
        </section>

        {/* ── Dhruva Tech ──────────────────────────────────────── */}
        <section className="section" id="dhruva" aria-labelledby="dhruva-title">
          <div className="container">
            <SectionHeading
              id="dhruva-title"
              eyebrow="Dhruva Tech · Pokhara, Nepal"
              title="E-waste in. Working products out."
              lead="Dhruva — the pole star — is the venture I co-founded to give discarded electronics a second life. We collect e-waste, test what still works, and rebuild it into things people use every day."
            />
            <div className="dhruva-grid">
              <TiltCard className="panel" >
                <div data-reveal>
                  <h3>What we make</h3>
                  <ul className="tick-list">
                    <li>Affordable robotics toys &amp; DIY kits for school students, built from recovered motors, gears and LEDs</li>
                    <li>Upcycled circuit-board decor and art, hard-drive clocks, lamps and PCB keychains</li>
                    <li>NFC profile cards and keyrings — tap to share contact details and socials, made from discarded boards</li>
                    <li>Corporate gifts and custom orders with a story behind every piece</li>
                  </ul>
                </div>
              </TiltCard>
              <TiltCard className="panel">
                <div data-reveal>
                  <h3>What we do</h3>
                  <ul className="tick-list">
                    <li>Robotics training for students</li>
                    <li>Repair &amp; maker sessions</li>
                    <li>E-waste collection across Pokhara</li>
                    <li>Hands-on learning built on real, recovered hardware</li>
                  </ul>
                </div>
              </TiltCard>
              <TiltCard className="panel panel-accent">
                <div data-reveal>
                  <h3>How it works</h3>
                  <ol className="process-list">
                    <li><strong>Collect</strong><span>Discarded electronics from across Pokhara</span></li>
                    <li><strong>Separate &amp; disassemble</strong><span>Recovered components are tested — most still work</span></li>
                    <li><strong>Create</strong><span>Rebuilt into kits, decor, clocks, lamps and NFC products</span></li>
                  </ol>
                </div>
              </TiltCard>
            </div>
            <div className="dhruva-context" data-reveal>
              <p>
                <strong>~700,000 kg</strong> of e-waste is estimated in Pokhara every year, and by Dhruva Tech’s
                estimate <strong>70%+</strong> of discarded motors, LEDs, coils and switches still work. That gap
                between “thrown away” and “still useful” is exactly where we build.
              </p>
              <a className="text-link" href={LINKS.dhruva} target="_blank" rel="noreferrer">
                dhruvatech.com.np ↗
              </a>
            </div>
          </div>
        </section>

        {/* ── Flagship work ────────────────────────────────────── */}
        <section className="section section-alt" id="work" aria-labelledby="work-title">
          <div className="container">
            <SectionHeading
              id="work-title"
              eyebrow="Flagship work"
              title="Three builds. No filler."
              lead="Only the serious engineering makes this page — a safety system for industrial workers, a complete smart-home platform, and an award-winning autonomous robot."
            />
            <div className="project-grid">
              {PROJECTS.map((project) => (
                <TiltCard key={project.name} className="project-card">
                  <article data-reveal style={{ '--accent': project.accent } as CSSProperties}>
                    <div className="project-top">
                      <span className="project-index" aria-hidden="true">{project.index}</span>
                      <span className="project-kind">{project.kind}</span>
                    </div>
                    {project.image && (
                      <img className="project-image" src={project.image} alt={project.imageAlt ?? ''} loading="lazy" />
                    )}
                    <h3>{project.name}</h3>
                    <p className="project-summary">{project.summary}</p>
                    <ul className="tick-list">
                      {project.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <ul className="chip-list" aria-label={`Technologies used in ${project.name}`}>
                      {project.stack.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <a className="text-link" href={project.href} target="_blank" rel="noreferrer">
                      View on GitHub ↗
                    </a>
                  </article>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* ── Experience & education ───────────────────────────── */}
        <section className="section" id="experience" aria-labelledby="experience-title">
          <div className="container two-col">
            <div>
              <SectionHeading id="experience-title" eyebrow="Experience" title="Building, leading, teaching." />
              <ol className="timeline">
                {TIMELINE.map((item) => (
                  <li key={`${item.role}-${item.period}`} data-reveal>
                    <p className="timeline-period">{item.period}</p>
                    <h3>{item.role}</h3>
                    <p className="timeline-place">{item.place}</p>
                    <p>{item.detail}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <SectionHeading id="education-title" eyebrow="Education" title="Computer Engineering." />
              <div className="panel education-card" data-reveal>
                <p className="timeline-period">8th semester</p>
                <h3>B.E. Computer Engineering</h3>
                <p className="timeline-place">Paschchimanchal Campus (IOE, TU) · Pokhara, Nepal</p>
                <p>
                  Final-semester computer engineering student focused on robotics, IoT and embedded systems —
                  and applying that engineering directly as co-founder of Dhruva Tech.
                </p>
              </div>
              <div className="panel education-card" data-reveal>
                <p className="timeline-period">2020 — 2022</p>
                <h3>High School</h3>
                <p className="timeline-place">AmarSingh Secondary School · Pokhara, Nepal</p>
              </div>
              <div className="panel quote-card" data-reveal>
                <p>
                  “Building intelligent systems and autonomous solutions for real-world problems — and giving
                  discarded technology a second life while I’m at it.”
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Skills ───────────────────────────────────────────── */}
        <section className="section section-alt" id="skills" aria-labelledby="skills-title">
          <div className="container">
            <SectionHeading
              id="skills-title"
              eyebrow="Capabilities"
              title="Hardware to software, end to end."
              lead="From PCB and sensor to app and dashboard — I build the whole system, not just one layer of it."
            />
            <div className="skill-grid">
              {SKILL_GROUPS.map((group) => (
                <TiltCard key={group.title} className="panel skill-card">
                  <div data-reveal>
                    <h3>{group.title}</h3>
                    <ul className="chip-list">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* ── Contact ──────────────────────────────────────────── */}
        <section className="section contact" id="contact" aria-labelledby="contact-title">
          <div className="container contact-inner" data-reveal>
            <p className="eyebrow"><span className="eyebrow-star" aria-hidden="true">✦</span> Contact</p>
            <h2 id="contact-title">Let’s build something that matters.</h2>
            <p className="section-lead">
              Robotics, IoT, embedded systems, or turning e-waste into products people love — I’m in Pokhara,
              Nepal, and I reply to serious messages.
            </p>
            <div className="hero-actions contact-actions">
              <a className="button button-primary" href={LINKS.email}>aabiskarregmi3@gmail.com</a>
              <a className="button button-ghost" href={LINKS.dhruva} target="_blank" rel="noreferrer">
                Dhruva Tech ↗
              </a>
            </div>
            <ul className="social-list" aria-label="Social profiles">
              <li><a href={LINKS.github} target="_blank" rel="noreferrer">GitHub<span>@aabiskarregmi</span></a></li>
              <li><a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn<span>@aabiskarregmi</span></a></li>
              <li><a href={LINKS.instagram} target="_blank" rel="noreferrer">Instagram<span>@aabiskar_._regmi</span></a></li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>
            <span className="brand-star" aria-hidden="true">✦</span> Aabiskar Regmi — Co-founder, Dhruva Tech
          </p>
          <p>Pokhara, Nepal · Rewire. Reuse. Reimagine.</p>
          <p className="footer-small">© {new Date().getFullYear()} Aabiskar Regmi</p>
        </div>
      </footer>
    </div>
  );
}
