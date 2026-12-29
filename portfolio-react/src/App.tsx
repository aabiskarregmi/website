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
  sketch: 'helmet' | 'home' | 'mouse';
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
    accent: '#e11d48',
    sketch: 'helmet',
  },
  {
    index: '02',
    name: 'Smart Home Automation & Energy Monitoring',
    kind: 'IoT system · Firmware to cloud',
    summary:
      'A complete IoT system I worked on — ESP32 firmware and a custom PCB in the home, a Node.js backend in the cloud, and a mobile app to control loads and watch energy use live.',
    points: [
      'Live energy telemetry — voltage, current, power, frequency and power factor over MQTT',
      'Relay control with schedules and automation rules (e.g. cut a load when power spikes)',
      'Energy history, graphs and cost summaries with slab-based tariff settings',
      'Node.js + Express + MongoDB backend with Socket.IO realtime updates and alerts',
      'Custom KiCad PCB design for the hardware',
    ],
    stack: ['ESP32', 'MQTT', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'Flutter', 'KiCad'],
    href: 'https://github.com/AnjalSubedi/IOT-based-Home-Automation-Energy-Monitoring-System',
    accent: '#2456c8',
    sketch: 'home',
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
    accent: '#0f766e',
    sketch: 'mouse',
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

/* Hand-drawn project sketches (inline SVG, pen on paper) */
function Sketch({ kind }: { kind: Project['sketch'] }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 3,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  return (
    <svg className={`project-sketch sketch-${kind}`} viewBox="0 0 320 190" role="img"
      aria-label={kind === 'helmet' ? 'Hand-drawn sketch of a smart safety helmet' : kind === 'home' ? 'Hand-drawn sketch of a smart home with a phone' : 'Hand-drawn sketch of a micromouse robot in a maze'}>
      {kind === 'helmet' && (
        <g {...common}>
          <path d="M70 128 C66 74 104 38 160 36 C218 38 254 76 250 128" />
          <path d="M52 130 C110 120 212 120 268 130 C262 143 238 148 160 148 C82 148 58 143 52 130 Z" />
          <path d="M112 118 C116 82 134 58 160 48" strokeDasharray="2 8" />
          <path d="M160 36 C160 24 168 18 178 16" />
          <circle cx="184" cy="15" r="5" />
          <path d="M96 164 h34 M190 164 h34" />
          <path d="M126 164 c10-14 18 14 28 0 c8-11 14 8 22 0" stroke="#e11d48" />
          <path d="M238 62 l18-14 M246 78 l22-6" stroke="#e11d48" />
          <text x="196" y="34" className="sketch-note">SOS!</text>
          <text x="42" y="182" className="sketch-note">vitals + fall alert</text>
        </g>
      )}
      {kind === 'home' && (
        <g {...common}>
          <path d="M52 104 L132 40 L214 104" />
          <path d="M72 92 V158 H194 V92" />
          <path d="M118 158 V118 h30 v40" />
          <path d="M88 104 h18 M162 104 h18" />
          <circle cx="97" cy="122" r="9" stroke="#eab308" />
          <path d="M97 104 v-6 M82 112 l-5-5 M112 112 l5-5" stroke="#eab308" />
          <rect x="228" y="58" width="52" height="96" rx="10" transform="rotate(4 254 106)" />
          <path d="M246 140 h18" />
          <path d="M254 82 c-10 14-14 20-14 27 a14 14 0 0 0 28 0 c0-7-4-13-14-27 Z" stroke="#e11d48" />
          <path d="M196 84 C210 76 218 76 230 82" strokeDasharray="2 7" />
          <text x="52" y="182" className="sketch-note">lights · AC · energy</text>
        </g>
      )}
      {kind === 'mouse' && (
        <g {...common}>
          <path d="M36 164 V36 H150 M36 100 H104 V164 M150 36 V84 H238 M238 36 V132 H286 M286 84 H196 V164 H104" opacity="0.55" />
          <path d="M58 146 C96 146 96 118 128 118 C160 118 160 146 196 146" stroke="#0f766e" strokeDasharray="3 8" />
          <g transform="rotate(-4 212 128)">
            <rect x="178" y="106" width="68" height="42" rx="12" />
            <circle cx="196" cy="152" r="10" />
            <circle cx="230" cy="152" r="10" />
            <circle cx="200" cy="122" r="4" fill="currentColor" />
            <circle cx="224" cy="122" r="4" fill="currentColor" />
            <path d="M212 106 V88 M198 88 h28" />
          </g>
          <path d="M252 96 l14-10 M258 112 h18" stroke="#e11d48" />
          <text x="40" y="26" className="sketch-note">find the centre →</text>
        </g>
      )}
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 1.67.41.36.78 1.06 0 2.14 0 1.07-.01 1.93-.01 2.19 0 .3.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.72C24 .77 23.2 0 22.22 0Z"/></svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" /></svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2.5" /><path d="m3.5 7 8.5 6 8.5-6" /></svg>
  );
}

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

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      document.documentElement.style.setProperty('--burn', progress.toFixed(3));
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const canvas = document.querySelector<HTMLCanvasElement>('.flame-canvas');
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let w = 0; let h = 0; let raf = 0;
    const resize = () => {
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      w = window.innerWidth; h = Math.round(window.innerHeight * 0.55);
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);
    type P = { x: number; y: number; vx: number; vy: number; r: number; life: number; max: number; spark: boolean; seed: number };
    const parts: P[] = [];
    const tongues = Array.from({ length: 26 }, () => Math.random());
    const spawn = (intensity: number, time: number) => {
      const n = Math.round(6 + intensity * 16);
      for (let i = 0; i < n; i++) {
        const spark = Math.random() < 0.07;
        const ti = Math.floor(Math.random() * tongues.length);
        const clusterX = (ti / tongues.length) * w + Math.sin(time * 0.0011 + ti * 1.7) * 26;
        const x = Math.random() < 0.82
          ? clusterX + (Math.random() - 0.5) * (w / tongues.length) * 1.5
          : Math.random() * w;
        parts.push({
          x,
          y: h + 16,
          vx: (Math.random() - 0.5) * (spark ? 2.2 : 0.5),
          vy: -(1.6 + Math.random() * 3.1) * (0.5 + intensity * 1.05),
          r: spark ? 0.8 + Math.random() * 1.6 : 22 + Math.random() * 52,
          life: 0,
          max: spark ? 80 + Math.random() * 90 : 52 + Math.random() * 52,
          spark,
          seed: Math.random() * 1000,
        });
      }
    };
    const frame = (time: number) => {
      const burn = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--burn')) || 0;
      const intensity = 0.22 + burn * 0.78;
      spawn(intensity, time);
      ctx.clearRect(0, 0, w, h);
      // soft flame body
      ctx.globalCompositeOperation = 'lighter';
      ctx.filter = 'blur(7px)';
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.life++;
        const sway = Math.sin(time * 0.004 + p.seed) * 1.15 + Math.sin(p.y * 0.02 + p.seed) * 0.8;
        p.x += p.vx + sway;
        p.y += p.vy;
        p.vy *= 0.994;
        const t = p.life / p.max;
        if (t >= 1 || p.y < -80) { parts.splice(i, 1); continue; }
        if (p.spark) continue;
        const r = p.r * (1 - t * 0.8) * (0.45 + intensity * 0.85);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
        const a = (0.20 * (1 - t) + 0.02) * (0.35 + intensity * 0.85);
        if (t < 0.25) {
          g.addColorStop(0, `rgba(255, 250, 225, ${a * 1.7})`);
          g.addColorStop(0.3, `rgba(255, 205, 90, ${a * 1.25})`);
          g.addColorStop(0.65, `rgba(255, 120, 30, ${a * 0.8})`);
        } else {
          g.addColorStop(0, `rgba(255, 190, 80, ${a * 1.15})`);
          g.addColorStop(0.4, `rgba(240, 100, 24, ${a * 0.85})`);
          g.addColorStop(0.75, `rgba(170, 45, 10, ${a * 0.5})`);
        }
        g.addColorStop(1, 'rgba(90, 20, 4, 0)');
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, r * 0.62, r * 1.45, sway * 0.06, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();
      }
      // bright cores + sparks, unblurred
      ctx.filter = 'none';
      for (const p of parts) {
        const t = p.life / p.max;
        if (p.spark) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * (1 - t * 0.5), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, ${185 + Math.round(55 * (1 - t))}, 80, ${0.95 * (1 - t)})`;
          ctx.shadowColor = 'rgba(255,150,40,0.9)';
          ctx.shadowBlur = 8;
          ctx.fill();
          ctx.shadowBlur = 0;
        } else if (t < 0.3) {
          const r = p.r * 0.34 * (1 - t) * (0.45 + intensity * 0.85);
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
          g.addColorStop(0, `rgba(255,255,240,${0.35 * (1 - t / 0.3) * intensity})`);
          g.addColorStop(1, 'rgba(255,190,70,0)');
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, r * 0.7, r * 1.5, 0, 0, Math.PI * 2);
          ctx.fillStyle = g;
          ctx.fill();
        }
      }
      if (parts.length > 1400) parts.splice(0, parts.length - 1400);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);

  return (
    <div className="site">
      <div className="burn-edge" aria-hidden="true" />
      <canvas className="flame-canvas" aria-hidden="true" />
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
                    <Sketch kind={project.sketch} />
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
                    <a className="icon-link" href={project.href} target="_blank" rel="noreferrer" aria-label={`${project.name} on GitHub`}>
                      <GitHubIcon />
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
            <ul className="social-list" aria-label="Contact and social profiles">
              <li><a href={LINKS.email} aria-label="Email Aabiskar"><MailIcon /></a></li>
              <li><a href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubIcon /></a></li>
              <li><a href={LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a></li>
              <li><a href={LINKS.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon /></a></li>
            </ul>
            <div className="hero-actions contact-actions">
              <a className="button button-ghost" href={LINKS.dhruva} target="_blank" rel="noreferrer">
                Dhruva Tech ↗
              </a>
            </div>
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
