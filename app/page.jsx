'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const words = ['Faith', 'Strength', 'Brotherhood', 'Discipline', 'Mentorship', 'Purpose'];

const assets = {
  logo: '/assets/iccyc-logo.png',
  logoWhite: '/assets/iccyc-logo-white.png',
  hero: '/assets/section-1-hero.png',
  training: '/assets/section-2-training.png',
  competition: '/assets/section-3-competition.png',
  community: '/assets/section-4-community.png',
  video: '/assets/community-video.mp4',
};

const pillars = [
  ['Strength', 'قوة', 'Training that builds the body and sharpens discipline.'],
  ['Brotherhood', 'أخوّة', 'A place where young brothers grow together, not alone.'],
  ['Challenge', 'تحدّي', 'Healthy competition through sports, teamwork, and effort.'],
  ['Mentorship', 'إرشاد', 'Older brothers guiding younger ones with patience and purpose.'],
];

function Typewriter() {
  const [wordIndex, setWordIndex] = useState(0);
  const [typed, setTyped] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    const timer = setTimeout(() => {
      if (!deleting && typed.length < current.length) setTyped(current.slice(0, typed.length + 1));
      else if (!deleting && typed === current) setDeleting(true);
      else if (deleting && typed.length > 0) setTyped(current.slice(0, typed.length - 1));
      else {
        setDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }, !deleting && typed === current ? 1000 : deleting ? 45 : 80);
    return () => clearTimeout(timer);
  }, [typed, deleting, wordIndex]);

  return <span className="typeWord">{typed}<b>|</b></span>;
}

function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.75, delay }}>
      {children}
    </motion.div>
  );
}

function BackgroundArt({ src, strength = 'strong', position = 'center' }) {
  return (
    <div className={`bgArt ${strength}`}>
      <img src={src} alt="" style={{ objectPosition: position }} />
      <div className="bgShade" />
    </div>
  );
}

function ArtPanel({ src, title, className = '' }) {
  return (
    <motion.div className={`artPanel ${className}`} initial={{ opacity: 0, scale: 0.96, y: 30 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.9 }} whileHover={{ scale: 1.015 }}>
      <img src={src} alt={title} />
      <div className="artOverlay" />
      <div className="artLabel">{title}</div>
    </motion.div>
  );
}

function Marquee() {
  const items = ['Faith', 'Brotherhood', 'Strength', 'Purpose', 'Mentorship', 'Community', 'Growth'];
  const doubled = useMemo(() => [...items, ...items, ...items], []);
  return (
    <div className="marquee">
      <motion.div animate={{ x: ['0%', '-50%'] }} transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}>
        {doubled.map((item, i) => <span key={i}>{item}</span>)}
      </motion.div>
    </div>
  );
}

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const heroLift = useTransform(scrollYProgress, [0, 0.25], [0, 120]);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => { document.documentElement.style.scrollBehavior = 'auto'; };
  }, []);

  return (
    <main className="site">
      <div className="gridGlow" />
      <nav className="nav">
        <a href="#top" className="brand"><img src={assets.logo} alt="ICCYC logo" /><span><strong>ICCYC</strong><small>Youth Community</small></span></a>
        <button className="menuBtn" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? '×' : '☰'}</button>
        <div className={`navLinks ${menuOpen ? 'open' : ''}`}>
          {['About','Training','Events','Mentorship','Join'].map((n) => <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{n}</a>)}
          <a href="#join" className="navCta">Get Involved</a>
        </div>
      </nav>

      <section id="top" className="hero section">
        <BackgroundArt src={assets.hero} strength="heroBg" position="center bottom" />
        <motion.div className="heroOrb" style={{ y: heroLift }} />
        <div className="heroGrid content">
          <Reveal className="heroCopy">
            <div className="eyebrow"><span /> Islamic Center of Claremont Youth Community</div>
            <h1>We build <Typewriter /> together.</h1>
            <p className="lead">A youth community for training, competition, mentorship, and real brotherhood — where young Muslims grow together in body, character, and iman.</p>
            <div className="buttonRow"><a className="primaryBtn" href="#join">Join the Community →</a><a className="ghostBtn" href="#community">Feel the Vibe</a></div>
            <div className="quoteBox"><strong>إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ</strong><span>The believers are but brothers.</span></div>
          </Reveal>
          <ArtPanel src={assets.hero} title="Section 1 — Arrival" className="heroPanel" />
        </div>
      </section>

      <Marquee />

      <section id="about" className="section about">
        <BackgroundArt src={assets.community} strength="soft" position="center center" />
        <div className="content split">
          <Reveal><div className="tag">About ICCYC</div><h2>Not just activities. A place to belong.</h2></Reveal>
          <Reveal delay={0.1}><p className="sectionLead">ICCYC is built as a living community: young people train together, compete together, learn together, and build bonds that last beyond one event.</p></Reveal>
        </div>
        <div className="content cards">
          {pillars.map(([title, arabic, text], i) => <Reveal key={title} delay={i * 0.08} className="card"><div className="cardIcon">✦</div><h3>{title}</h3><b>{arabic}</b><p>{text}</p></Reveal>)}
        </div>
      </section>

      <section id="training" className="section feature">
        <BackgroundArt src={assets.training} strength="medium" position="center center" />
        <div className="content featureGrid">
          <ArtPanel src={assets.training} title="Section 2 — Training Growth" />
          <Reveal className="glass"><div className="tag">Training</div><h2>Growth is earned.</h2><p>Dumbbell curls, calisthenics, pull-ups, push-ups, and coaching moments that teach consistency, discipline, and confidence.</p><ul><li>Coach helping younger kids</li><li>Skill progression</li><li>Safe training habits</li><li>Discipline through movement</li></ul></Reveal>
        </div>
      </section>

      <section id="events" className="section feature">
        <BackgroundArt src={assets.competition} strength="medium" position="center center" />
        <div className="content featureGrid reverse">
          <Reveal className="glass"><div className="tag">Competition</div><h2>Energy with direction.</h2><p>Sprinting, wrestling, basketball, racing, and team challenges create the spark. The deeper win is teamwork, respect, and learning how to push limits without losing brotherhood.</p><div className="chips"><span>Sprinting</span><span>Wrestling</span><span>Basketball</span><span>Racing</span><span>Teamwork</span></div></Reveal>
          <ArtPanel src={assets.competition} title="Section 3 — Competition Energy" />
        </div>
      </section>

      <section id="community" className="section community">
        <BackgroundArt src={assets.community} strength="communityBg" position="center center" />
        <div className="content communityIntro">
          <Reveal className="glass"><div className="tag">Community</div><h2>This is the heart.</h2><p>Grilling, laughing, sitting together, talking, sunset, and mentorship. This is what makes ICCYC more than sports — a place where younger kids are seen, older brothers lead, and everyone belongs.</p></Reveal>
        </div>
        <div className="content"><ArtPanel src={assets.community} title="Section 4 — Brotherhood + Community" className="communityPanel" /></div>
      </section>

      <section id="mentorship" className="section videoSection">
        <BackgroundArt src={assets.community} strength="soft" position="center bottom" />
        <div className="content videoGrid">
          <Reveal><div className="tag">Mentorship + Video</div><h2>Young brothers need examples, not lectures.</h2><p>Drop one real community video here later. The page is already prepared for it.</p><p className="arabicLine">نحن مجتمع واحد، لهدف واحد.</p></Reveal>
          <Reveal className="videoBox" delay={0.1}><video src={assets.video} poster={assets.community} controls /><div className="playHint">▶ Future ICCYC Video</div></Reveal>
        </div>
      </section>

      <section id="join" className="section ctaSection">
        <BackgroundArt src={assets.hero} strength="soft" position="center bottom" />
        <div className="content ctaBox">
          <Reveal><h2>Ready to build this?</h2><p>One polished landing page now. Real events, sign-up forms, photos, and updates can be added as ICCYC grows.</p></Reveal>
          <Reveal delay={0.1}><a href="mailto:info@example.com" className="primaryBtn">Contact ICCYC →</a></Reveal>
        </div>
      </section>
    </main>
  );
}
