import React, { useEffect, useRef, useState } from 'react';
import { profile, projects, skills } from './profile';

const fullName = `${profile.firstName} ${profile.lastName}`;
const asset = (file) => `${import.meta.env.BASE_URL}${file}`;
const nav = [['Home','home'], ['About','about'], ['Skills','skills'], ['Work','work'], ['Contact','contact']];

function Icon({ name, size = 20 }) {
  const paths = {
    arrow: <><path d="M5 19 19 5M7 5h12v12"/></>,
    right: <><path d="M4 12h15m-6-6 6 6-6 6"/></>,
    code: <><path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/></>,
    github: <><path d="M9 19c-4 1.2-4-2-6-2.5M15 22v-3.4c.1-1-.3-1.5-.6-1.8 3.2-.4 6.6-1.6 6.6-7A5.4 5.4 0 0 0 19.5 6a5 5 0 0 0-.1-4S18.2 1.6 15 3.5a13 13 0 0 0-6 0C5.8 1.6 4.6 2 4.6 2a5 5 0 0 0-.1 4A5.4 5.4 0 0 0 3 9.8c0 5.4 3.4 6.6 6.6 7-.3.3-.6.9-.6 1.8V22"/></>,
    linkedin: <><rect x="3" y="8" width="4" height="13" rx="1"/><path d="M3 3h4v2H3zM11 21V8h4v2c1-3 6-3 6 2v9h-4v-7c0-2-2-2-2 0v7z"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    map: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    phone: <><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 18h4"/></>,
    globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z"/></>,
    layers: <><path d="m12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5"/></>,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

function Button({ href, children, variant = 'lime', external = false }) {
  return <a className={`button ${variant}`} href={href} {...(external ? {target:'_blank', rel:'noreferrer'} : {})}>{children}<span className="button-icon"><Icon name="arrow" size={17}/></span></a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const close = (event) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);
  return <header className="header">
    <a className="logo" href="#home" aria-label="Portfolio home"><span className="logo-icon"><Icon name="code" size={20}/></span><span>{profile.firstName.toLowerCase()}<b>.</b>dev</span></a>
    <button className="menu-button" aria-expanded={open} aria-controls="main-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'}/></button>
    <nav id="main-nav" className={open ? 'nav open' : 'nav'} aria-label="Main navigation">{nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}</nav>
    <div className="header-cta"><Button variant="black" href="#work">See my work</Button></div>
  </header>;
}

function Portrait() {
  const links = [[profile.github,'github','GitHub'],[profile.linkedin,'linkedin','LinkedIn'],[profile.email && `mailto:${profile.email}`,'mail','Email']].filter(([url]) => url);
  return <div className="portrait-card"><div className="portrait">
    {profile.photo ? <img src={asset(profile.photo)} alt={fullName} className="portrait-image"/> : <div className="portrait-placeholder" aria-label="Profile photo placeholder"><div className="portrait-grid"/><div className="portrait-ring"/><div className="portrait-symbol"><Icon name="code" size={90}/></div><span className="portrait-caption">HELLO, WORLD<span>.</span></span></div>}
    <div className="portrait-label"><span className="tiny-dot"/> DEVELOPER PORTFOLIO</div>
    {links.length > 0 && <div className="socials">{links.map(([url, icon, label]) => <a key={label} href={url} aria-label={label} {...(icon !== 'mail' ? {target:'_blank',rel:'noreferrer'} : {})}><Icon name={icon}/></a>)}</div>}
  </div></div>;
}

function Hero() {
  return <section className="hero" id="home">
    <div className="hero-copy"><p className="hello">Hey there. I'm</p><h1>{profile.firstName}<br/><span>{profile.lastName}</span><b>.</b></h1><p className="hero-description">{profile.intro}</p><Button href="#contact">Let's connect</Button></div>
    <Portrait/>
    <div className="hero-side"><p className="eyebrow side-note">Based in {profile.location}<br/>Web & mobile development</p><h2>{profile.role}</h2><div className="mini-stack"><span>JS</span><span>R</span><span>TS</span><span>GIT</span></div><p className="side-caption"><strong>Code with purpose.</strong><br/>Create with curiosity.</p></div>
  </section>;
}

function StackStrip() { return <div className="stack-strip" aria-label="Technologies"><span className="stack-title">My development<br/>toolkit</span>{['React','React Native','JavaScript','TypeScript','Expo','GitHub'].map((name) => <span key={name} className="stack-word">{name}</span>)}</div>; }

function Artwork({ type }) {
  if (type === 'gear') return <div className="art art-gear" aria-hidden="true"><span className="art-kicker">GEARGO / APP CONCEPT</span><div className="gear-back"><div className="device phone"><div className="device-top"><span>9:41</span><span>● ●</span></div><span className="screen-title">Gear<span>Go.</span></span><small>Ready for the outdoors?</small><div className="gear-banner"><span>Get outside.<br/>Gear up.</span><div className="gear-shape"/></div><div className="device-sub">Explore equipment <span>↗</span></div><div className="gear-items"><div><i>◈</i><small>Camping</small></div><div><i>◉</i><small>Sports</small></div></div><div className="device-bottom">●　○　○　○</div></div><div className="device phone second-phone"><div className="device-top"><span>9:41</span><span>● ●</span></div><small>← Equipment</small><div className="product-visual"><div className="tent"/></div><span className="screen-title small">Trail tent</span><small>Rental details</small><div className="screen-button">Reserve gear</div></div></div></div>;
  if (type === 'web') return <div className="art art-web" aria-hidden="true"><span className="art-kicker">REACT / UI EXPLORATIONS</span><div className="browser-mock"><div className="browser-bar"><i/><i/><i/><span>react-ui.lab</span></div><div className="browser-content"><div className="browser-menu"><b>UI<span>.</span>lab</b><i/><i/><i/><i/></div><div className="browser-main"><div className="browser-label">COMPONENTS / 01</div><b>Make it simple.</b><div className="browser-line"/><div className="browser-grid"><div><span>01</span><i/></div><div><span>02</span><i/></div><div><span>03</span><i/></div></div><div className="browser-input"/><div className="browser-cta">Submit ↗</div></div></div></div></div>;
  return <div className="art art-mobile" aria-hidden="true"><span className="art-kicker">EXPO / MOBILE UI</span><div className="mobile-demo"><div className="device phone"><div className="device-top"><span>9:41</span><span>● ●</span></div><span className="screen-title small">Contacts.</span><div className="mock-search">⌕ Search</div>{['Alex','Jordan','Sam','Taylor'].map((x,i)=><div className="mock-contact" key={x}><i>{x[0]}</i><div><b>{x}</b><small>Contact {i+1}</small></div></div>)}</div><div className="device phone chat-phone"><div className="device-top"><span>9:41</span><span>● ●</span></div><span className="screen-title small">Messages.</span><div className="chat-date">TODAY</div><div className="chat-bubble">Hey there!</div><div className="chat-bubble sent">Hello, world.</div><div className="chat-bubble">Let's build something.</div><div className="mock-search">Type a message…</div></div></div></div>;
}

function About() { return <section className="about section-pad" id="about"><div className="about-copy"><p className="eyebrow">01 / A little about me</p><h2>I like building things that <span>make everyday life a little easier.</span></h2><p>{profile.about}</p><div className="about-links"><span><Icon name="map"/>{profile.location}</span><span><Icon name="code"/>React & React Native</span></div><Button href={profile.resume ? asset(profile.resume) : '#work'} variant="black" external={Boolean(profile.resume)}>{profile.resume ? 'View my résumé' : 'Explore my projects'}</Button></div><div className="about-visuals"><div className="code-tile"><span className="art-kicker">01 / THE CODE</span><div className="code-window"><div>const <b>developer</b> = {'{'}</div><div>　 passion: <em>'building'</em>,</div><div>　 mindset: <em>'curious'</em>,</div><div>　 learning: <strong>true</strong></div><div>{'}'};</div></div><span className="tile-bottom">Always learning<span>↗</span></span></div><div className="design-tile"><span className="art-kicker">02 / THE INTERFACE</span><div className="design-orbit"><div/><div/><span>UI<span>.</span></span></div><span className="tile-bottom">Made with intention<span>↗</span></span></div></div></section>; }

function Skills() { return <section id="skills" className="skills section-pad"><div className="section-top"><p className="eyebrow">02 / What I work with</p><h2>Curiosity meets<br/><span>clean code.</span></h2><p>From the first idea to the interface, I’m learning to create better experiences one component at a time.</p></div><div className="skills-grid">{skills.map((skill,i) => <article key={skill.title} className="skill-card"><div className="skill-top"><Icon name={['globe','phone','layers'][i]} size={29}/><span>0{i+1}</span></div><h3>{skill.title}</h3><p>{skill.description}</p><div className="tags">{skill.tools.map(tool => <span key={tool}>{tool}</span>)}</div></article>)}</div></section>; }

function ProjectCard({ project, onSelect }) { return <article className="project-card"><Artwork type={project.artwork}/><div className="project-info"><div className="project-meta"><span>{project.category}</span><span>{project.number}</span></div><div className="project-title"><h3>{project.name}</h3><button className="round-button" onClick={() => onSelect(project)} aria-label={`Read about ${project.name}`}><Icon name="arrow"/></button></div><p>{project.description}</p><div className="tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div><button className="text-button" onClick={() => onSelect(project)}>Project details <Icon name="right" size={16}/></button></div></article>; }

function ProjectDialog({ project, onClose }) {
  const dialog = useRef(null);
  useEffect(() => { if (project && !dialog.current.open) dialog.current.showModal(); else if (!project && dialog.current.open) dialog.current.close(); }, [project]);
  return <dialog ref={dialog} className="project-dialog" aria-labelledby="project-dialog-title" onCancel={onClose} onClose={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }}><div className="dialog-inner">{project && <><button className="dialog-close" onClick={onClose} aria-label="Close project details"><Icon name="close"/></button><Artwork type={project.artwork}/><p className="eyebrow">{project.status}</p><h2 id="project-dialog-title">{project.name}</h2><p>{project.detail}</p><div className="tags">{project.stack.map(t => <span key={t}>{t}</span>)}</div>{project.url && <Button href={project.url} external variant="black">View project</Button>}</>}</div></dialog>;
}

function Work() { const [selected, setSelected] = useState(null); return <section id="work" className="work section-pad"><div className="work-heading"><div><p className="eyebrow">03 / Selected projects</p><h2>Ideas into <span>reality.</span></h2></div><p>A few academic and learning projects that reflect my development journey.</p></div><div className="project-grid">{projects.map(project => <ProjectCard key={project.id} project={project} onSelect={setSelected}/>)}</div><ProjectDialog project={selected} onClose={() => setSelected(null)}/></section>; }

function Contact() {
  const links = [
    { href: profile.email && `mailto:${profile.email}`, label: 'Email me', variant: 'black' },
    { href: profile.phone && `tel:${profile.phone}`, label: `Call ${profile.phone}` },
    { href: profile.phone && `https://wa.me/${profile.phone.replace(/\D/g, '')}`, label: 'WhatsApp', external: true },
    { href: profile.github, label: 'GitHub', external: true },
    { href: profile.linkedin, label: 'LinkedIn', external: true },
  ].filter(({ href }) => href);

  return <section id="contact" className="contact section-pad">
    <div>
      <p className="eyebrow">04 / Let's connect</p>
      <h2>Have an idea?<br/>Let's <span>build it.</span></h2>
      <p>I’m interested in connecting with other developers, learning from new experiences, and exploring opportunities to create useful digital products.</p>
    </div>
    <div className="contact-links">
      {links.map(({ href, label, variant = 'outline', external }) => (
        <Button key={label} href={href} variant={variant} external={external}>{label}</Button>
      ))}
      {profile.instagram && <a className="instagram-link" href={profile.instagram} target="_blank" rel="noreferrer">
        {profile.instagramQr && <span className="instagram-qr">
          <img src={asset(profile.instagramQr)} alt="" width="860" height="1470" loading="lazy"/>
        </span>}
        <span className="instagram-label">Instagram <Icon name="arrow" size={17}/></span>
      </a>}
      {links.length === 0 && !profile.instagram && <span className="contact-pending">Contact links coming soon.</span>}
      <span className="contact-location"><Icon name="map"/>{profile.location}</span>
    </div>
  </section>;
}

export default function App() { useEffect(() => { document.title = `${fullName} — Developer Portfolio`; }, []); return <><a className="skip-link" href="#main">Skip to content</a><div className="site"><Header/><main id="main"><Hero/><StackStrip/><About/><Skills/><Work/><Contact/></main><footer className="footer"><a className="logo" href="#home"><span className="logo-icon"><Icon name="code" size={20}/></span>{profile.firstName.toLowerCase()}.dev</a><span>© {new Date().getFullYear()} {fullName} · Built with React.</span><a href="#home">Back to top ↑</a></footer></div></>; }
