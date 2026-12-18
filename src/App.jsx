import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  BarChart3,
  BrainCircuit,
  Briefcase,
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Heart,
  Home,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Send,
  Sparkles,
  Sun,
  Sparkle,
  UserRound,
  Workflow,
  X,
} from 'lucide-react';
import { certificates, contactEmail, focusAreas, projects, socialLinks } from './data.js';

const iconMap = {
  Code2,
  BarChart3,
  BrainCircuit,
  GraduationCap,
  Workflow,
};
const socialIconMap = { GitHub: Github, LinkedIn: Linkedin };
const navIconMap = {
  Home,
  About: UserRound,
  Skills: BrainCircuit,
  Projects: Code2,
  Experience: Briefcase,
  Certificates: Award,
  Contact: Mail,
};

const filters = ['All projects', 'Month 1', 'Month 2', 'Additional Projects'];
const navigation = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Experience', '#experience'],
  ['Certificates', '#certificates'],
  ['Contact', '#contact'],
];

function SocialLinks({ footer = false }) {
  return (
    <div className={`social-links${footer ? ' social-links--footer' : ''}`}>
      {socialLinks.map((item) => {
        const Icon = socialIconMap[item.label];
        return (
        <a
          href={item.href}
          key={item.label}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open Srija's ${item.label} profile`}
          title={`Open Srija's ${item.label} profile`}
        >
          <Icon size={17} aria-hidden="true" />
          <span>{item.label}</span>
        </a>
        );
      })}
      <a
        href={contactEmail === 'YOUR_EMAIL_HERE' ? '#contact' : `mailto:${contactEmail}`}
        aria-label={contactEmail === 'YOUR_EMAIL_HERE' ? 'Add an email address in src/data.js' : 'Email Srija'}
        title={contactEmail === 'YOUR_EMAIL_HERE' ? 'Add an email address in src/data.js' : `Email ${contactEmail}`}
      >
        <Mail size={17} aria-hidden="true" />
        <span>Email</span>
      </a>
    </div>
  );
}

function SectionHeading({ eyebrow, title, detail, align = 'left' }) {
  return (
    <div className={`section-heading section-heading--${align} reveal`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {detail && <p>{detail}</p>}
    </div>
  );
}

function ProjectCard({ project, onPreview, index }) {
  return (
    <article
      className={`project-card glass-card reveal delay-${Math.min(index % 3, 2)}`}
      style={{ '--card-index': index }}
    >
      <button
        type="button"
        className="project-card__preview"
        onClick={() => onPreview(project)}
        aria-label={`Open ${project.name} screenshot and details`}
      >
        <img src={project.image} alt={`${project.name} deployed website screenshot`} loading="lazy" decoding="async" />
        <span className="project-card__image-glow" aria-hidden="true" />
        <span className="project-card__image-open"><ExternalLink size={16} /> View project</span>
      </button>
      <div className="project-card__content">
        <div className="project-card__meta">
          <span className={`project-label${project.type === 'Major Project' ? ' project-label--major' : ''}`}>
            {project.type.startsWith('Mini Project') ? 'Mini Project' : project.type}
          </span>
          <span className="project-month">{project.category}</span>
        </div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="project-card__tags" aria-label="Technology tags">
          {(project.tags || [project.category, project.type]).slice(0, 3).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="project-card__actions">
          <a href={project.url} target="_blank" rel="noreferrer" className="text-link">
            Live demo <ExternalLink size={15} aria-hidden="true" />
          </a>
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" className="text-link">
              GitHub <Github size={15} aria-hidden="true" />
            </a>
          )}
          <button
            type="button"
            className="preview-link"
            onClick={() => onPreview(project)}
            aria-label={`Preview ${project.name} details`}
          >
            Preview <ArrowUpRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

function ProjectDialog({ project, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
    return undefined;
  }, [project]);

  return (
    <dialog
      className="project-dialog"
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
      aria-labelledby="project-dialog-title"
    >
      {project && (
        <div className="project-dialog__inner">
          <button
            className="icon-button project-dialog__close"
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
          >
            <X size={19} />
          </button>
          <span className="eyebrow">{project.category} · {project.type}</span>
          <h2 id="project-dialog-title">{project.name}</h2>
          <img className="project-dialog__image" src={project.image} alt={`${project.name} live website screenshot`} />
          <p>{project.description}</p>
          <div className="dialog-tags">
            {(project.tags || [project.category, project.type]).slice(0, 4).map((tag) => <span key={tag}>{tag}</span>)}
          </div>
          <a className="button button--primary" href={project.url} target="_blank" rel="noreferrer">
            Visit live project <ExternalLink size={16} aria-hidden="true" />
          </a>
        </div>
      )}
    </dialog>
  );
}

function CertificateCard({ certificate, onPreview, index }) {
  return (
    <article className={`certificate-card glass-card reveal delay-${Math.min(index % 3, 2)}`}>
      <button
        type="button"
        className="certificate-card__preview"
        onClick={() => onPreview(certificate)}
        aria-label={`View ${certificate.name} document`}
      >
        <img src={certificate.image} alt={`${certificate.name} issued by ${certificate.issuer}`} loading="lazy" decoding="async" />
        <span className="certificate-card__view"><ExternalLink size={14} /> Enlarge</span>
      </button>
      <div className="certificate-card__content">
        <div className="certificate-card__meta">
          <span className="certificate-label">{certificate.kind}</span>
          <span className="certificate-card__date">{certificate.date}</span>
        </div>
        <h3>{certificate.name}</h3>
        <p>{certificate.issuer}</p>
      </div>
    </article>
  );
}

function CertificateDialog({ certificate, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    if (certificate && !dialog.open) dialog.showModal();
    if (!certificate && dialog.open) dialog.close();
    return undefined;
  }, [certificate]);

  return (
    <dialog
      className="project-dialog certificate-dialog"
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
      aria-labelledby="certificate-dialog-title"
    >
      {certificate && (
        <div className="project-dialog__inner">
          <button
            className="icon-button project-dialog__close"
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
          >
            <X size={19} />
          </button>
          <span className="eyebrow">{certificate.kind} · {certificate.issuer}</span>
          <h2 id="certificate-dialog-title">{certificate.name}</h2>
          <img
            className="certificate-dialog__image"
            src={certificate.image}
            alt={`${certificate.name} issued by ${certificate.issuer}`}
          />
          <p>{certificate.description}</p>
          <span className="certificate-dialog__date">{certificate.date}</span>
        </div>
      )}
    </dialog>
  );
}

function CounterStat({ value, label, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const start = performance.now();
      const duration = 900;
      const frame = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        setCount(Math.round(value * (1 - (1 - progress) ** 3)));
        if (progress < 1) requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
      observer.disconnect();
    }, { threshold: 0.6 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div className="counter-stat" ref={ref}>
      <span className="counter-stat__value">{String(count).padStart(2, '0')}{suffix}</span>
      <span className="counter-stat__label">{label}</span>
    </div>
  );
}

function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: 'Hi! I can help you explore Srija’s projects, education, and focus areas.',
    },
  ]);
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, open]);

  useEffect(() => {
    if (!open) return undefined;
    const closeOnScroll = () => setOpen(false);
    window.addEventListener('scroll', closeOnScroll, { passive: true });
    return () => window.removeEventListener('scroll', closeOnScroll);
  }, [open]);

  function answerFor(prompt) {
    const text = prompt.toLowerCase();
    if (text.includes('project')) {
      return `There are ${projects.length} projects listed across Month 1, Month 2, and Additional Projects. You can filter them in the Projects section.`;
    }
    if (text.includes('educat') || text.includes('college') || text.includes('study')) {
      return 'Srija is pursuing a B.Tech in Artificial Intelligence and Data Science at Jayalakshmi Institute of Technology.';
    }
    if (text.includes('skill') || text.includes('focus') || text.includes('interest')) {
      return 'Srija’s stated areas of interest are web development, artificial intelligence, data science, and machine learning.';
    }
    if (text.includes('contact') || text.includes('email') || text.includes('reach')) {
      return 'Use the contact form on this page. The email address is an editable placeholder until Srija adds a verified address.';
    }
    return 'I can answer questions about projects, education, focus areas, and how to get in touch. Try asking about one of those.';
  }

  function sendMessage(event) {
    event.preventDefault();
    const trimmed = question.trim();
    if (!trimmed) return;
    setMessages((current) => [
      ...current,
      { from: 'user', text: trimmed },
      { from: 'bot', text: answerFor(trimmed) },
    ]);
    setQuestion('');
  }

  return (
    <div className="chat-widget">
      {open && (
        <section className="chat-panel glass-card" aria-label="Portfolio assistant">
          <div className="chat-panel__header">
            <div className="chat-avatar"><Sparkles size={17} aria-hidden="true" /></div>
            <div>
              <strong>Portfolio assistant</strong>
              <span><i /> Here to help</span>
            </div>
            <button type="button" className="icon-button" onClick={() => setOpen(false)} aria-label="Close assistant">
              <X size={18} />
            </button>
          </div>
          <div className="chat-panel__messages" ref={listRef} aria-live="polite">
            {messages.map((message, index) => (
              <p className={`chat-message chat-message--${message.from}`} key={`${message.from}-${index}`}>
                {message.text}
              </p>
            ))}
          </div>
          <form className="chat-panel__form" onSubmit={sendMessage}>
            <label className="sr-only" htmlFor="chat-question">Ask about this portfolio</label>
            <input
              id="chat-question"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Ask me something..."
            />
            <button type="submit" className="chat-send" aria-label="Send message" disabled={!question.trim()}>
              <Send size={17} />
            </button>
          </form>
        </section>
      )}
      <button
        className="chat-toggle"
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={open ? 'Close portfolio assistant' : 'Open portfolio assistant'}
      >
        {open ? <X size={21} /> : <MessageCircle size={21} />}
        {!open && <span>Ask me</span>}
      </button>
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'dark');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [activeFilter, setActiveFilter] = useState('All projects');
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [selectedFocus, setSelectedFocus] = useState(focusAreas[0].title);
  const [typedRole, setTypedRole] = useState('');
  const [copied, setCopied] = useState(false);
  const [formStatus, setFormStatus] = useState('');
  const [showTop, setShowTop] = useState(false);
  const heroVisualRef = useRef(null);
  const roleOptions = useMemo(() => ['AI & ML Enthusiast', 'Web Developer'], []);

  const visibleProjects = activeFilter === 'All projects'
    ? projects
    : projects.filter((project) => project.category === activeFilter);
  const selectedFocusArea = focusAreas.find((area) => area.title === selectedFocus);

  function moveHeroArtwork(event) {
    if (!heroVisualRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const bounds = heroVisualRef.current.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroVisualRef.current.style.setProperty('--pointer-x', `${x * 14}px`);
    heroVisualRef.current.style.setProperty('--pointer-y', `${y * 14}px`);
  }

  function resetHeroArtwork() {
    heroVisualRef.current?.style.setProperty('--pointer-x', '0px');
    heroVisualRef.current?.style.setProperty('--pointer-y', '0px');
  }

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    let wordIndex = 0;
    let characterIndex = 0;
    let deleting = false;
    let timeoutId;

    function tick() {
      const currentWord = roleOptions[wordIndex];
      characterIndex += deleting ? -1 : 1;
      setTypedRole(currentWord.slice(0, characterIndex));
      let delay = deleting ? 48 : 88;
      if (!deleting && characterIndex === currentWord.length) {
        deleting = true;
        delay = 1450;
      } else if (deleting && characterIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % roleOptions.length;
        delay = 350;
      }
      timeoutId = window.setTimeout(tick, delay);
    }

    timeoutId = window.setTimeout(tick, 500);
    return () => window.clearTimeout(timeoutId);
  }, [roleOptions]);

  useEffect(() => {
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
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries.filter((entry) => entry.isIntersecting);
        if (visibleSections.length) {
          const current = visibleSections.sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          setActiveSection(current.target.id);
        }
      },
      { rootMargin: '-18% 0px -68% 0px', threshold: [0, 0.1, 0.3, 0.6] },
    );
    navigation.forEach(([, href]) => {
      const section = document.querySelector(href);
      if (section) sectionObserver.observe(section);
    });

    const onScroll = () => setShowTop(window.scrollY > 560);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      sectionObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [activeFilter]);

  async function copyEmail() {
    if (contactEmail === 'YOUR_EMAIL_HERE') {
      setFormStatus('Add a verified email address in src/data.js to enable email copying.');
      return;
    }
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setFormStatus('Could not access the clipboard. Please copy the email address manually.');
    }
  }

  async function submitContact(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const body = `Hello Srija,\n\n${message}\n\nFrom: ${name}\nReply to: ${email}`;

    if (contactEmail !== 'YOUR_EMAIL_HERE') {
      window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(`Portfolio enquiry from ${name}`)}&body=${encodeURIComponent(body)}`;
      setFormStatus('Your email app should open with your message ready to send.');
      return;
    }

    try {
      await navigator.clipboard.writeText(body);
      setFormStatus('Your message was copied. Add a verified email in src/data.js to enable direct email sending.');
    } catch {
      setFormStatus('Add a verified email in src/data.js to enable direct email sending.');
    }
  }

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <aside className={`sidebar${menuOpen ? ' sidebar--mobile-open' : ''}`} aria-label="Portfolio sidebar">
        <div className="sidebar__top">
          <a className="brand" href="#home" aria-label="Srija Saravanan home" onClick={() => setMenuOpen(false)}>
            <span className="brand__mark">S<span>.</span></span>
            <span className="brand__text">
              <span className="brand__name">Srija Saravanan</span>
              <span className="brand__role">WEB DEVELOPER</span>
            </span>
          </a>
          <button
            className="menu-toggle icon-button"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
        <span className="sidebar__label">WORKSPACE</span>
        <nav className="sidebar__nav" aria-label="Main navigation">
          {navigation.map(([label, href]) => {
            const Icon = navIconMap[label];
            return (
              <a
                key={href}
                href={href}
                className={`sidebar__link${activeSection === href.slice(1) ? ' sidebar__link--active' : ''}`}
                onClick={() => {
                  setActiveSection(href.slice(1));
                  setMenuOpen(false);
                }}
                aria-label={label}
                title={label}
                aria-current={activeSection === href.slice(1) ? 'page' : undefined}
              >
                <Icon size={17} aria-hidden="true" />
                <span>{label}</span>
                {activeSection === href.slice(1) && <i aria-hidden="true" />}
              </a>
            );
          })}
        </nav>
        <div className="sidebar__bottom">
          <div className="sidebar__theme-row">
            <span className="sidebar__theme-label"><Sparkles size={15} /> Appearance</span>
            <button
              className="theme-toggle"
              type="button"
              onClick={() => setTheme((value) => value === 'dark' ? 'light' : 'dark')}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              <span>{theme === 'dark' ? 'Dark' : 'Light'}</span>
              <span className="theme-toggle__track">{theme === 'dark' ? <Moon size={12} /> : <Sun size={12} />}</span>
            </button>
          </div>
          <span className="sidebar__label sidebar__label--social">CONNECT</span>
          <SocialLinks />
          <p className="sidebar__copyright">© {new Date().getFullYear()} Srija Saravanan</p>
        </div>
      </aside>

      <div className="main-content">
      <main id="main">
        <section className="hero section-wrap" id="home">
          <div className="hero__copy">
            <div className="hero-kicker reveal">
              <span className="hero-kicker__pulse" />
              AVAILABLE FOR CREATIVE WORK
            </div>
            <p className="hero__intro reveal delay-1">Hi, I'm</p>
            <h1 className="hero__name reveal delay-1">Srija <span>Saravanan</span></h1>
            <p className="hero__role reveal delay-2">
              AI &amp; Data Science Student <span className="role-divider">|</span> <span className="typing-text">Web Developer</span>
            </p>
            <p className="hero__description reveal delay-2">
              Web developer and AI & Data Science student exploring how thoughtful technology can become useful, human-centered work.
            </p>
            <div className="hero__actions reveal delay-3">
              <a
                className="button button--primary"
                href="/srija-saravanan-resume.txt"
                download="Srija-Saravanan-Resume.txt"
              >
                <Download size={16} aria-hidden="true" /> Download Resume
              </a>
              <a className="button button--secondary" href="#projects">
                Explore My Work <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="hero__social reveal delay-3">
              <span className="hero__social-label">FIND ME</span><SocialLinks />
            </div>
          </div>
          <div
            className="hero__visual reveal delay-2"
            ref={heroVisualRef}
            onPointerMove={moveHeroArtwork}
            onPointerLeave={resetHeroArtwork}
          >
            <div className="hero__halo hero__halo--outer" />
            <div className="hero__halo hero__halo--inner" />
            <div className="cinematic-laptop" aria-label="Stylized 3D laptop preview of Srija's portfolio">
              <div className="laptop-screen">
                <div className="laptop-screen__bar">
                  <span><i /><i /><i /></span>
                  <b>SRIJA.DEV</b>
                  <Menu size={10} />
                </div>
                <div className="laptop-screen__content">
                  <div className="laptop-screen__portrait">
                    <img src="/srija-s-portrait.png" alt="Portrait of Srija Saravanan" />
                  </div>
                  <div className="laptop-screen__copy">
                    <span>HELLO, I'M</span>
                    <strong>Srija<br />Saravanan</strong>
                    <small>AI &amp; Data Science <i /> Web Developer</small>
                  </div>
                </div>
                <div className="laptop-screen__reflection" />
              </div>
              <div className="laptop-hinge" />
              <div className="laptop-base">
                <div className="laptop-trackpad" />
                <div className="laptop-keys" aria-hidden="true">
                  {Array.from({ length: 45 }).map((_, index) => <i key={index} />)}
                </div>
                <div className="laptop-notch" />
              </div>
            </div>
            <div className="hero-float hero-float--code glass-card" aria-hidden="true">
              <Code2 size={22} />
              <span className="hero-float__code">&lt;/&gt;</span>
            </div>
            <div className="hero-float hero-float--brain glass-card" aria-hidden="true">
              <BrainCircuit size={24} />
            </div>
            <div className="hero-float hero-float--spark glass-card" aria-hidden="true">
              <Sparkles size={19} />
            </div>
            <div className="hero-float hero-float--terminal glass-card" aria-hidden="true">
              <span><i /> <i /> <i /></span>
              <code>build<span>_</span></code>
            </div>
            <span className="hero__slogan">Dream <i>·</i> Code <i>·</i> Innovate</span>
          </div>
          <a className="scroll-cue" href="#about"><span /> Scroll to explore <ArrowDown size={14} /></a>
        </section>

        <section className="stats-strip section-wrap reveal" aria-label="Portfolio overview">
          <CounterStat value={projects.length} label="PROJECTS" />
          <span className="stats-strip__divider" />
          <CounterStat value={filters.length - 1} label="PROJECT COLLECTIONS" />
          <span className="stats-strip__divider" />
          <CounterStat value={focusAreas.length} label="AREAS OF INTEREST" />
          <span className="stats-strip__note"><Sparkle size={16} /> Built with curiosity</span>
        </section>

        <section className="about section-wrap section-pad" id="about">
          <SectionHeading
            eyebrow="A LITTLE ABOUT ME"
            title={<>Curious by nature.<br /><span>Building with intention.</span></>}
            detail="I’m Srija Saravanan, a web developer and Artificial Intelligence & Data Science student in Dharmapuri, Tamil Nadu."
          />
          <div className="about__grid">
            <div className="about__story glass-card reveal">
              <span className="about__quote-mark">“</span>
              <span className="about__story-kicker"><Sparkles size={15} /> A student who loves to explore</span>
              <p>
                I enjoy bringing design and technology together through projects. My learning journey spans web development,
                artificial intelligence, and data science—with plenty of room to discover what comes next.
              </p>
              <a className="text-link" href="#experience">Explore my journey <ArrowRight size={15} /></a>
            </div>
            <div className="about__timeline reveal delay-1">
              <span className="about__timeline-line" />
              <article className="about__timeline-card glass-card">
                <span className="about__timeline-icon"><GraduationCap size={20} /></span>
                <div>
                  <span className="fact-label">EDUCATION</span>
                  <h3>B.Tech Artificial Intelligence and Data Science</h3>
                  <p>Jayalakshmi Institute of Technology</p>
                </div>
                <span className="timeline-card__note">Dates not provided</span>
              </article>
              <article className="about__timeline-card glass-card">
                <span className="about__timeline-icon about__timeline-icon--blue"><MapPin size={19} /></span>
                <div>
                  <span className="fact-label">BASED IN</span>
                  <h3>Dharmapuri, Tamil Nadu</h3>
                  <p>India</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="focus-section section-wrap section-pad" id="skills">
          <SectionHeading
            eyebrow="WHAT I’M EXPLORING"
            title={<>Areas of <span>curiosity</span></>}
            detail="Tap a field to explore. These are interests—not proficiency scores or claims about a specific tech stack."
          />
          <div className="focus-layout">
            <div className="focus-grid">
              {focusAreas.map((area, index) => {
                const Icon = iconMap[area.icon];
                return (
                  <button
                    className={`focus-card glass-card reveal delay-${index % 3}${selectedFocus === area.title ? ' is-selected' : ''}`}
                    key={area.title}
                    type="button"
                    onClick={() => setSelectedFocus(area.title)}
                    aria-pressed={selectedFocus === area.title}
                  >
                    <span className={`focus-card__icon focus-card__icon--${area.tone}`}><Icon size={21} /></span>
                    <span className="focus-card__title">{area.title}</span>
                    <span className="focus-card__hint">{area.description}</span>
                    <ArrowUpRight size={16} className="focus-card__arrow" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
            <div className="focus-feature glass-card reveal delay-2" aria-live="polite">
              <div className="focus-feature__orb"><Sparkles size={27} /></div>
              <span className="fact-label">CURRENTLY EXPLORING</span>
              <h3>{selectedFocusArea?.title}</h3>
              <p>{selectedFocusArea?.description}. An open-ended learning path, explored through coursework and personal projects.</p>
              <span className="focus-feature__index">0{focusAreas.findIndex((area) => area.title === selectedFocus) + 1} <i>/ 0{focusAreas.length}</i></span>
            </div>
          </div>
        </section>

        <section className="projects-section section-wrap section-pad" id="projects">
          <SectionHeading
            eyebrow="SELECTED WORK"
            title={<>Small ideas. <span>Real projects.</span></>}
            detail="A collection of projects from my learning journey. Project summaries and technology tags can be updated with verified details."
          />
          <div className="projects-toolbar reveal">
            <div className="filter-list" role="group" aria-label="Filter projects by category">
              {filters.map((filter) => (
                <button
                  type="button"
                  key={filter}
                  className={`filter-button${activeFilter === filter ? ' is-active' : ''}`}
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={activeFilter === filter}
                >
                  {filter}
                  {filter === 'All projects' && <span className="filter-count">{projects.length}</span>}
                </button>
              ))}
            </div>
            <span className="project-count">{visibleProjects.length} projects</span>
          </div>
          <div className="projects-grid" aria-live="polite">
            {visibleProjects.map((project) => (
              <ProjectCard
                project={project}
                key={project.name}
                index={projects.indexOf(project)}
                onPreview={setSelectedProject}
              />
            ))}
          </div>
        </section>

        <section className="journey-section section-wrap section-pad" id="experience">
          <SectionHeading
            eyebrow="EXPERIENCE & EDUCATION"
            title={<>Learning, one step <span>at a time.</span></>}
            detail="A clear timeline—only confirmed milestones, with room for verified experience and training."
          />
          <div className="journey-grid">
            <div className="timeline">
              <div className="timeline-item reveal">
                <span className="timeline-item__dot"><GraduationCap size={18} /></span>
                <div className="timeline-card glass-card">
                  <span className="timeline-card__eyebrow">EDUCATION</span>
                  <h3>B.Tech — Artificial Intelligence and Data Science</h3>
                  <p>Jayalakshmi Institute of Technology</p>
                  <span className="timeline-card__note">Dates not provided</span>
                </div>
              </div>
              <div className="timeline-item reveal delay-1">
                <span className="timeline-item__dot timeline-item__dot--muted"><Briefcase size={17} /></span>
                <div className="timeline-card glass-card timeline-card--placeholder">
                  <span className="timeline-card__eyebrow">EXPERIENCE & TRAINING</span>
                  <h3>Experience timeline</h3>
                  <p>No roles or training details provided yet. Add verified experience here when ready.</p>
                  <a className="text-link" href="#contact">Get in touch <ArrowRight size={15} /></a>
                </div>
              </div>
            </div>
            <aside className="recognition-card glass-card reveal delay-2">
              <div className="recognition-card__icon"><BrainCircuit size={22} /></div>
              <span className="timeline-card__eyebrow">ALWAYS IN PROGRESS</span>
              <h3>Every project is part of the journey.</h3>
              <p>Browse the project collection to see what I’ve been exploring across web development and AI.</p>
              <div className="recognition-card__line" />
              <a className="text-link" href="#projects">Explore projects <ArrowRight size={15} /></a>
            </aside>
          </div>
        </section>

        <section className="certificates-section section-wrap section-pad" id="certificates">
          <SectionHeading
            eyebrow="CERTIFICATES & ACHIEVEMENTS"
            title={<>Milestones worth <span>celebrating.</span></>}
            detail="Certificates, course completions, and the internship offer letter are shown as supplied. Select any document to view it larger."
          />
          <div className="certificates-grid">
            {certificates.map((certificate, index) => (
              <CertificateCard
                certificate={certificate}
                key={certificate.image}
                index={index}
                onPreview={setSelectedCertificate}
              />
            ))}
          </div>
        </section>

        <section className="contact-section section-wrap section-pad" id="contact">
          <div className="contact-card reveal">
            <div className="contact-card__glow" />
            <div className="contact-card__intro">
              <span className="eyebrow">HAVE A QUESTION OR IDEA?</span>
              <h2>Let’s make something <span>meaningful.</span></h2>
              <p>Have a project in mind or want to connect? Send a note—I’d love to hear from you.</p>
              <div className="contact-email-row">
                <span className="contact-email-row__icon"><MessageCircle size={18} /></span>
                <span className="contact-email-row__address">
                  {contactEmail === 'YOUR_EMAIL_HERE' ? 'Add your email in src/data.js' : contactEmail}
                </span>
                <button
                  className="icon-button contact-copy"
                  type="button"
                  onClick={copyEmail}
                  aria-label={copied ? 'Email copied' : 'Copy email address'}
                  title={contactEmail === 'YOUR_EMAIL_HERE' ? 'Set your email in src/data.js first' : 'Copy email'}
                >
                  {copied ? <Check size={17} /> : <Copy size={17} />}
                </button>
              </div>
              <div className="contact-socials">
                <span>AROUND THE WEB</span><SocialLinks />
              </div>
            </div>
            <form className="contact-form" onSubmit={submitContact}>
              <div className="form-field">
                <label htmlFor="contact-name">Your name</label>
                <input id="contact-name" name="name" autoComplete="name" placeholder="How should I address you?" required maxLength={100} />
              </div>
              <div className="form-field">
                <label htmlFor="contact-email">Email address</label>
                <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} />
              </div>
              <div className="form-field">
                <label htmlFor="contact-message">Your message</label>
                <textarea id="contact-message" name="message" rows="4" placeholder="Tell me a little about it..." required maxLength={5000} />
              </div>
              <button type="submit" className="button button--primary form-submit">
                Send a message <ArrowUpRight size={16} aria-hidden="true" />
              </button>
              <p className="form-status" role="status" aria-live="polite">{formStatus}</p>
              <p className="form-note">Your mail app opens when an email address is configured. No backend submission is used.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-footer__main">
          <a className="brand" href="#home" aria-label="Back to top">
            <span className="brand__mark">S<span>.</span></span>
            <span className="brand__name">Srija Saravanan</span>
          </a>
          <p>Thoughtful learning. Meaningful building.</p>
          <SocialLinks footer />
        </div>
        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} Srija Saravanan</span>
          <a href="#home">Back to the top <ArrowUp size={14} /></a>
          <span>Designed with care <Heart size={13} aria-label="love" /></span>
        </div>
      </footer>
      </div>

      <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CertificateDialog
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
      <ChatWidget />
      <button
        className={`back-to-top${showTop ? ' back-to-top--visible' : ''}`}
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        tabIndex={showTop ? 0 : -1}
      >
        <ArrowUp size={18} />
      </button>
    </div>
  );
}

export default App;
