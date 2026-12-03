import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import {
  ArrowRight, ArrowUpRight, Menu, X, Check, Sparkles, Database,
  Lock, Plug, Globe, Search, Layers, Terminal, Smartphone, Gamepad2, MessageCircle, Plus, Minus
} from 'lucide-react';
import LiveEditor from './LiveEditor';
import V2Page from './V2Page';
import ProjectDashboard from './features/dashboard/ProjectDashboard';

function HeroArt() {
  return (
    <div className="hero-art" aria-hidden="true">
      <motion.svg
        className="hero-art-left"
        viewBox="0 0 220 220"
        fill="none"
        animate={{ y: [0, -10, 0], rotate: [0, 4, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="24" y="24" width="128" height="128" rx="28" fill="#FAEDCD" stroke="#080808" strokeWidth="2.5" />
        <circle cx="88" cy="88" r="42" fill="#FFFFFF" stroke="#080808" strokeWidth="2.5" />
        <circle cx="88" cy="88" r="64" stroke="#080808" strokeWidth="1.8" strokeDasharray="6 6" />
        <path d="M168 36 L174 52 L190 58 L174 64 L168 80 L162 64 L146 58 L162 52 Z" fill="#FAEDCD" stroke="#080808" strokeWidth="2" />
      </motion.svg>

      <motion.svg
        className="hero-art-right"
        viewBox="0 0 240 240"
        fill="none"
        animate={{ y: [0, 12, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M40 164 A80 80 0 0 1 200 164 Z" fill="#FFFFFF" stroke="#080808" strokeWidth="2.5" />
        <path d="M68 164 A52 52 0 0 1 172 164 Z" fill="#FAEDCD" stroke="#080808" strokeWidth="2.5" />
        <rect x="116" y="28" width="64" height="64" rx="14" transform="rotate(15 116 28)" fill="#FAEDCD" stroke="#080808" strokeWidth="2.5" />
        <circle cx="62" cy="64" r="16" fill="#FFFFFF" stroke="#080808" strokeWidth="2.5" />
        <path d="M38 192 Q78 176 118 192 T198 192" stroke="#080808" strokeWidth="2.5" strokeLinecap="round" />
      </motion.svg>
    </div>
  );
}

const MARQUEE_ITEMS = [
  'WHATSAPP-FIRST',
  'INSTANT PREVIEWS',
  'VERSION ROLLBACK',
  'INR BILLING',
  'CUSTOM DOMAINS',
  'ZERO MIX-UPS'
];

function EditorialMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="art-marquee" aria-hidden="true">
      <div className="art-marquee-track">
        {repeated.map((label, idx) => (
          <span className="art-marquee-item" key={`${label}-${idx}`}>
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
              <path d="M8 0 L10 6 L16 8 L10 10 L8 16 L6 10 L0 8 L6 6 Z" fill="#E76F51" stroke="#080808" strokeWidth="1.2" />
            </svg>
            <span>{label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function StudioSeal() {
  return (
    <div className="studio-seal" aria-hidden="true">
      <motion.svg
        viewBox="0 0 140 140"
        width="96"
        height="96"
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
      >
        <defs>
          <path id="sealCircle" d="M 70,70 m -48,0 a 48,48 0 1,1 96,0 a 48,48 0 1,1 -96,0" />
        </defs>
        <circle cx="70" cy="70" r="64" fill="#FAEDCD" stroke="#080808" strokeWidth="2" />
        <circle cx="70" cy="70" r="34" fill="#FFFFFF" stroke="#080808" strokeWidth="1.8" />
        <text fill="#080808" fontSize="10.2" fontWeight="800" fontFamily="DM Mono, monospace" letterSpacing="2.4">
          <textPath href="#sealCircle">BUILT ON WHATSAPP · LIVE IN INDIA · </textPath>
        </text>
      </motion.svg>
      <svg className="studio-seal-core" viewBox="0 0 28 28" width="24" height="24" fill="none">
        <path d="M14 2 L17.5 10.5 L26 14 L17.5 17.5 L14 26 L10.5 17.5 L2 14 L10.5 10.5 Z" fill="#E76F51" stroke="#080808" strokeWidth="1.8" />
      </svg>
    </div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 90, damping: 18 } }
};

function TypingText({ word, className, caretClassName = 'prompt-caret', ariaLabel, ariaHidden = false }) {
  const [count, setCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let delay = deleting ? 70 : 140;
    if (!deleting && count === word.length) delay = 1100;
    else if (deleting && count === 0) delay = 280;

    const timer = setTimeout(() => {
      if (!deleting && count === word.length) setDeleting(true);
      else if (deleting && count === 0) setDeleting(false);
      else setCount((c) => c + (deleting ? -1 : 1));
    }, delay);

    return () => clearTimeout(timer);
  }, [count, deleting, word.length]);

  return (
    <div className={className} aria-label={ariaLabel} aria-hidden={ariaHidden || undefined}>
      <span aria-hidden="true">{word.slice(0, count)}</span>
      <span className={caretClassName} aria-hidden="true" />
    </div>
  );
}

function ScrollWrite({ text, startOffset = 'start 94%', endOffset = 'start 55%' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [startOffset, endOffset]
  });
  const [count, setCount] = useState(0);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(1, latest));
    setCount(Math.round(clamped * text.length));
  });

  useEffect(() => {
    const clamped = Math.max(0, Math.min(1, scrollYProgress.get()));
    setCount(Math.round(clamped * text.length));
  }, [scrollYProgress, text.length]);

  const active = count > 0 && count < text.length;

  return (
    <span ref={ref} aria-label={text}>
      <span aria-hidden="true">
        {text.slice(0, count)}
        {active && <span className="scroll-write-caret" />}
        <span className="scroll-write-ghost">{text.slice(count)}</span>
      </span>
    </span>
  );
}

function Nav({ page, setPage }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSec, setActiveSec] = useState('product');

  useEffect(() => {
    const ids = ['product', 'solutions', 'pricing', 'community'];
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      let current = 'product';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) current = id;
      }
      setActiveSec(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goHome = () => { setPage('home'); setOpen(false); };

  return (
    <header className={scrolled && page !== 'editor' ? 'nav-wrap scrolled' : 'nav-wrap'}>
      <a className="brand" href="#top" onClick={goHome}><img src="/neptor-mark.webp" alt="Neptor" /><span>neptor</span></a>
      <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X size={20} /> : <Menu size={20} />}</button>
      <nav className={open ? 'nav-links show' : 'nav-links'}>
        <a href="#product" className={scrolled && activeSec === 'product' ? 'sec-active' : ''} onClick={goHome}>Product</a>
        <a href="#solutions" className={scrolled && activeSec === 'solutions' ? 'sec-active' : ''} onClick={goHome}>Solutions</a>
        <a href="#pricing" className={scrolled && activeSec === 'pricing' ? 'sec-active' : ''} onClick={goHome}>Pricing</a>
        <a href="#live-editor" className={page === 'editor' ? 'sec-active' : ''} onClick={(e) => { e.preventDefault(); setPage('editor'); setOpen(false); window.scrollTo({ top: 0 }); }}>Live Editor</a>
      </nav>
      <div className="nav-actions">
        <a className="nav-signin" href="#pricing" onClick={goHome}>Sign in</a>
        <a className="nav-cta" href="/app" onClick={(e) => { e.preventDefault(); setPage('app'); setOpen(false); }}>Get Started</a>
      </div>
    </header>
  );
}

const SHOWCASE_DATA = {
  'Local Business': [
    { title: 'Chai & Co. Café', tag: 'Food & Beverage', desc: 'Neighborhood café with daily menu updates via WhatsApp.', color: '#FFFFFF', img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=700&q=80' },
    { title: 'Veda Organics', tag: 'Retail Store', desc: 'Local organic grocer with location & timings.', color: '#E76F51', img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=700&q=80' },
    { title: 'FitPulse Studio', tag: 'Fitness', desc: 'Boutique gym with batch schedules & enquiry form.', color: '#FAEDCD', img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=700&q=80' }
  ],
  'Service Providers': [
    { title: 'Dr. Mehta Dental', tag: 'Clinic', desc: 'Appointment booking, services & Google Maps.', color: '#FFFFFF', img: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=700&q=80' },
    { title: 'Kiran Legal', tag: 'Advisory', desc: 'Clean consultation booking & practice areas.', color: '#E76F51', img: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=700&q=80' },
    { title: 'SparkHome Fix', tag: 'Home Services', desc: 'Instant WhatsApp lead capture & service areas.', color: '#FAEDCD', img: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=700&q=80' }
  ],
  Creators: [
    { title: 'Aarav Studio', tag: 'Photography', desc: 'Portfolio gallery with custom domain & SSL.', color: '#E76F51', img: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=80' },
    { title: 'Riya Designs', tag: 'Freelancer', desc: 'Case studies, testimonials & contact form.', color: '#FFFFFF', img: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=700&q=80' },
    { title: 'SoundCraft', tag: 'Audio', desc: 'Creator showcase with embedded reels.', color: '#FAEDCD', img: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=700&q=80' }
  ],
  Agencies: [
    { title: 'PixelCraft', tag: 'Digital Agency', desc: 'Multi-client workspaces with isolated contexts.', color: '#FFFFFF', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=700&q=80' },
    { title: 'GrowthLab', tag: 'Marketing', desc: 'Client landing pages with version history.', color: '#E76F51', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=700&q=80' },
    { title: 'BrandMint', tag: 'Studio', desc: 'Fast client previews & explicit approval flow.', color: '#FAEDCD', img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&q=80' }
  ]
};

const FEATURES = [
  { title: 'Create or edit without mixing projects.', desc: 'Neptor resolves your intent and isolates every project’s requirements, assets, and context.', cta: 'Start a project', icon: Sparkles, mockupTitle: 'Intent & Context Isolation', mockupBadge: 'Zero Mix-ups', items: ['CREATE_NEW_PROJECT resolved', 'Scoped to Chai & Co. Café', 'Clarifies ambiguous requests'] },
  { title: 'WhatsApp-first, synced with your dashboard.', desc: 'Start on WhatsApp, upload photos or menus, and manage everything from one dashboard.', cta: 'See workflow', icon: Database, mockupTitle: 'Unified Project State', mockupBadge: 'WhatsApp + Web', items: ['WhatsApp webhook synced', 'Assets linked to project', 'Consistent live status'] },
  { title: 'Private preview & explicit approval.', desc: 'Every change is validated and sent as a private preview before going live.', cta: 'Preview flow', icon: Lock, mockupTitle: 'Validation & Approval', mockupBadge: 'Preview Ready', items: ['Isolated build passed', 'Mobile & link checks OK', 'Awaiting your approval'] },
  { title: 'Version history & instant rollback.', desc: 'Immutable versions keep your last known-good live website safe.', cta: 'Explore versions', icon: Plug, mockupTitle: 'Immutable Versions', mockupBadge: 'Safe Releases', items: ['v3 — Candidate Preview', 'v2 — Currently Published', '1-click rollback ready'] },
  { title: 'Transparent credits & INR billing.', desc: 'See exact credit costs upfront with atomic ledger tracking.', cta: 'View pricing', icon: Globe, mockupTitle: 'Credit Ledger', mockupBadge: 'INR Ready', items: ['Cost quoted upfront', 'Atomic credit reservation', 'UPI / Razorpay supported'] },
  { title: 'Built-in SEO & custom domains.', desc: 'Publish to your custom domain with automatic SSL and local SEO.', cta: 'Check SEO', icon: Search, mockupTitle: 'SEO & Domain', mockupBadge: '100/100 Score', items: ['Custom domain + SSL active', 'Sitemap.xml generated', 'Local SEO metadata valid'] }
];

export default function App() {
  const [page, setPage] = useState(() => {
    if (window.location.pathname === '/v2') return 'v2';
    if (window.location.pathname === '/app') return 'app';
    return 'home';
  });
  const [prompt, setPrompt] = useState('');
  const [submittedPrompt, setSubmittedPrompt] = useState('');
  const [category, setCategory] = useState('Local Business');
  const [annual, setAnnual] = useState(false);
  const [faq, setFaq] = useState(0);

  const faqs = [
    ['How does INR billing work?', 'All plans are billed in INR via UPI, cards, or net banking with GST invoices included.'],
    ['Can I cancel or get a refund?', 'Yes. You can cancel anytime from your dashboard. Failed AI jobs automatically refund reserved credits.'],
    ['Can I connect my own custom domain?', 'Starter and Pro plans include custom domain mapping with automatic SSL certificates.']
  ];

  if (page === 'v2') {
    return <V2Page onBack={() => { window.history.pushState({}, '', '/'); setPage('home'); }} />;
  }

  if (page === 'app') {
    return (
      <ProjectDashboard
        onHome={() => { window.history.pushState({}, '', '/'); setPage('home'); }}
        onOpenProject={() => setPage('editor')}
      />
    );
  }

  return (
    <div className="app" id="top">
      {page !== 'editor' && <Nav page={page} setPage={setPage} />}
      <main>
        {page === 'editor' ? <LiveEditor onHome={() => setPage('home')} /> : (
          <>
            <section className="hero">
              <HeroArt />
              <div className="container hero-inner">
                <div className="hero-badge">AI-powered website creation for India</div>
                <h1>Build on the web.<br />Update on WhatsApp.</h1>
                <p className="hero-sub">Create, manage, and publish professional websites through conversational instructions—built for Indian businesses, freelancers, and agencies.</p>
                <div className="prompt-stage" id="hero-prompt">
                  <TypingText word="Neptor....!" className="prompt-brand" ariaLabel="Neptor" />
                  <form className="prompt-box" onSubmit={(e) => { e.preventDefault(); if (prompt.trim()) setSubmittedPrompt(prompt.trim()); }}>
                    <textarea
                      rows={3}
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          if (prompt.trim()) setSubmittedPrompt(prompt.trim());
                        }
                      }}
                      placeholder="Describe what you want to create..."
                    />
                    <div className="prompt-box-footer">
                      <button type="submit" className="prompt-btn">Start building <ArrowRight size={16} /></button>
                    </div>
                  </form>
                  {submittedPrompt && <div className="prompt-feedback"><Sparkles size={14} /> Generating preview for: <b>“{submittedPrompt}”</b></div>}
                </div>
                <div className="hero-integrations">
                  <span><Layers size={13} /> WhatsApp-First</span>
                  <span><Terminal size={13} /> Web Dashboard</span>
                  <span><Smartphone size={13} /> INR Billing</span>
                  <span><Gamepad2 size={13} /> Custom Domains</span>
                </div>
              </div>
              <div className="hero-wave" aria-hidden="true">
                <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
                  <motion.path fill="#FAF3EA" animate={{ d: ['M0,40 C320,95 620,0 960,52 C1180,84 1340,24 1440,38 L1440,90 L0,90 Z', 'M0,55 C360,10 680,88 1020,30 C1220,5 1360,65 1440,48 L1440,90 L0,90 Z', 'M0,40 C320,95 620,0 960,52 C1180,84 1340,24 1440,38 L1440,90 L0,90 Z'] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} />
                </svg>
              </div>
            </section>

            <EditorialMarquee />

            <section className="showcase-section" id="product">
              <div className="container">
                <div className="showcase-eyebrow"><span>CURATED TEMPLATES · LIVE WHATSAPP SYNC</span></div>
                <div className="category-pills">
                  {Object.keys(SHOWCASE_DATA).map((cat) => (
                    <button key={cat} className={category === cat ? 'cat-pill active' : 'cat-pill'} onClick={() => setCategory(cat)}>{cat}</button>
                  ))}
                </div>
                <AnimatePresence mode="wait">
                  <motion.div key={category} className="showcase-grid" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
                    {SHOWCASE_DATA[category].map((item, idx) => (
                      <div className="showcase-card" key={item.title}>
                        <span className="card-proof-index" aria-hidden="true">0{idx + 1}</span>
                        <div className="showcase-thumb" style={{ background: item.color }}>
                          <img src={item.img} alt={item.title} loading="lazy" />
                        </div>
                        <div className="showcase-body"><span className="showcase-tag">{item.tag}</span><h3>{item.title}</h3><p>{item.desc}</p></div>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </section>

            <section className="features-wrap" id="solutions">
              <div className="container">
                {FEATURES.map((feat, i) => {
                  const Icon = feat.icon;
                  return (
                    <motion.div key={feat.title} className={i % 2 === 1 ? 'feature-row reverse' : 'feature-row'} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
                      <div className="feature-text">
                        <div className="feature-meta-row">
                          <div className="feature-icon-badge"><Icon size={18} /></div>
                          <span className="feature-step-num">0{i + 1}</span>
                        </div>
                        <h2><ScrollWrite text={feat.title} /></h2>
                        <p><ScrollWrite text={feat.desc} startOffset="start 92%" endOffset="start 50%" /></p>
                        <a href="#hero-prompt" className="feature-cta">{feat.cta} <ArrowUpRight size={15} /></a>
                      </div>
                      <div className="feature-visual">
                        <div className="mockup-stage">
                          <div className="mockup-backdrop" aria-hidden="true" />
                          <div className="mockup-card">
                            <div className="mockup-head"><span>{feat.mockupTitle}</span><span className="mockup-pill">{feat.mockupBadge}</span></div>
                            <div className="mockup-list">{feat.items.map((line) => <div className="mockup-item" key={line}><Check size={14} /> <span>{line}</span></div>)}</div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </section>

            <section className="customers-section" id="customers">
              <div className="container">
                <div className="customers-head-wrap">
                  <div className="section-center-head">
                    <h2><ScrollWrite text="Built with Neptor." /></h2>
                    <p><ScrollWrite text="Explore live client websites created and updated through WhatsApp." startOffset="start 92%" endOffset="start 50%" /></p>
                  </div>
                  <StudioSeal />
                </div>
                <div className="customers-grid">
                  {[
                    { name: 'Chai & Co. Café', city: 'Bengaluru', type: 'Café & Bakery', url: 'https://chaiandco.neptor.link' },
                    { name: 'Dr. Mehta Dental', city: 'Mumbai', type: 'Dental Clinic', url: 'https://drmehtadental.neptor.link' },
                    { name: 'Aarav Studio', city: 'Delhi', type: 'Photography', url: 'https://aaravstudio.neptor.link' },
                    { name: 'FitPulse Studio', city: 'Pune', type: 'Fitness Club', url: 'https://fitpulse.neptor.link' }
                  ].map((c) => (
                    <div className="customer-card" key={c.name}>
                      <div className="customer-meta">
                        <span className="customer-tag"><span className="live-dot" aria-hidden="true" /> {c.type} · {c.city}</span>
                        <h3>{c.name}</h3>
                      </div>
                      <a className="customer-link" href={c.url} target="_blank" rel="noopener noreferrer">
                        Visit Demo <ArrowUpRight size={14} />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="pricing-section" id="pricing">
              <div className="container">
                <div className="section-center-head">
                  <h2><ScrollWrite text="Simple, transparent pricing." /></h2>
                  <div className="billing-toggle">
                    <button className={!annual ? 'active' : ''} onClick={() => setAnnual(false)}>Monthly</button>
                    <button className={annual ? 'active' : ''} onClick={() => setAnnual(true)}>Annual <span className="free-tag">2 months free</span></button>
                  </div>
                </div>
                <div className="pricing-grid">
                  <div className="price-card"><h3>Free</h3><div className="price-val">₹0<span>/month</span></div><p>For exploring ideas.</p><ul><li><Check size={14} /> 3 live projects</li><li><Check size={14} /> AI prompt builder</li><li><Check size={14} /> Neptor subdomain</li><li><Check size={14} /> WhatsApp updates</li><li><Check size={14} /> Basic SEO metadata</li></ul><a href="#hero-prompt" className="price-btn">Get Started</a></div>
                  <div className="price-card featured"><div className="popular-tag">Most Popular</div><h3>Starter</h3><div className="price-val">₹{annual ? '165' : '199'}<span>/month</span></div><p>For Indian businesses and creators.</p><ul><li><Check size={14} /> Unlimited projects</li><li><Check size={14} /> Custom domains &amp; SSL</li><li><Check size={14} /> Built-in database &amp; auth</li><li><Check size={14} /> Immutable version history</li><li><Check size={14} /> Priority WhatsApp sync</li></ul><a href="#hero-prompt" className="price-btn">Start Starter</a></div>
                  <div className="price-card"><h3>Pro</h3><div className="price-val">₹{annual ? '415' : '499'}<span>/month</span></div><p>For agencies shipping client sites.</p><ul><li><Check size={14} /> Multi-client workspaces</li><li><Check size={14} /> Team roles &amp; permissions</li><li><Check size={14} /> Priority AI generation</li><li><Check size={14} /> Custom integrations</li><li><Check size={14} /> GST invoicing &amp; support</li></ul><a href="#hero-prompt" className="price-btn">Go Pro</a></div>
                </div>
                <p className="trust-line">UPI, cards and net banking accepted. Billed in INR.</p>
                <div className="faq-wrap">
                  {faqs.map((f, i) => (
                    <div className="faq-item" key={f[0]}>
                      <button onClick={() => setFaq(faq === i ? -1 : i)}><span>{f[0]}</span>{faq === i ? <Minus size={16} /> : <Plus size={16} />}</button>
                      {faq === i && <p>{f[1]}</p>}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="final-cta" id="community">
              <motion.svg
                className="cta-art-rings"
                viewBox="0 0 600 600"
                fill="none"
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              >
                <circle cx="300" cy="300" r="260" stroke="#080808" strokeWidth="1.5" strokeDasharray="10 12" />
                <circle cx="300" cy="300" r="200" stroke="#080808" strokeWidth="1.5" strokeDasharray="4 10" />
                <circle cx="300" cy="300" r="140" stroke="#080808" strokeWidth="1.2" />
              </motion.svg>
              <div className="container final-cta-inner">
                <h2>
                  <ScrollWrite text="So, what do you" startOffset="start 96%" endOffset="end 92%" />
                  <br />
                  <span className="cta-highlight">
                    <ScrollWrite text="want to build?" startOffset="start 96%" endOffset="end 96%" />
                  </span>
                </h2>
                <a href="#hero-prompt" className="final-cta-btn">Start building <ArrowRight size={18} /></a>
              </div>
            </section>
          </>
        )}
      </main>
      {page !== 'editor' && (
        <footer className="footer" id="resources">
          <div className="container">
            <div className="footer-grid">
              <div className="footer-col"><h4>Product</h4><a href="#solutions">Features</a><a href="#pricing">Pricing</a><a href="#solutions">How It Works</a><a href="#hero-prompt">WhatsApp Builder</a><a href="#product">Templates</a></div>
              <div className="footer-col"><h4>Solutions</h4><a href="#product">Café &amp; Restaurant</a><a href="#product">Salon &amp; Spa</a><a href="#product">Coaching Institutes</a><a href="#solutions">Google Maps → Website</a><a href="#solutions">PDF Menu → Website</a></div>
              <div className="footer-col"><h4>Resources</h4><a href="#resources">Blog</a><a href="#resources">Help Center</a><a href="#community">Community</a><a href="https://status.neptor.me" target="_blank" rel="noopener noreferrer">Service Status</a><a href="#product">Changelog</a></div>
              <div className="footer-col"><h4>Company</h4><a href="#top">About Neptor</a><a href="#product">Customer Stories</a><a href="mailto:hello@neptor.me">hello@neptor.me</a><a href="#product">Partners &amp; Agencies</a></div>
              <div className="footer-col"><h4>Legal &amp; Trust</h4><a href="#resources">Privacy Policy</a><a href="#resources">Terms of Service</a><a href="#resources">DPDP Compliance</a><a href="#resources">Refund Policy</a><a href="#product">Neptor vs Macaly</a><a href="#hero-prompt">Switch to Neptor</a></div>
            </div>
            <div className="footer-bottom">
              <span>EN / India</span>
              <span>© 2026 Neptor. All rights reserved.</span>
            </div>
          </div>
          <TypingText word="neptor....." className="footer-giant" caretClassName="footer-caret" ariaHidden />
        </footer>
      )}
      <a className="wa-float" href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 32 32" width="26" height="26" fill="currentColor" aria-hidden="true">
          <path d="M16.01 3C8.83 3 3 8.83 3 16.01c0 2.53.73 4.9 1.98 6.91L3.36 29l6.26-1.64A12.94 12.94 0 0 0 16.01 29C23.18 29 29 23.18 29 16.01 29 8.83 23.18 3 16.01 3zm0 23.62c-2.06 0-4.08-.56-5.84-1.61l-.42-.25-3.71.97.99-3.62-.27-.44A10.56 10.56 0 0 1 5.4 16c0-5.85 4.76-10.61 10.61-10.61 5.85 0 10.61 4.76 10.61 10.61 0 5.85-4.76 10.62-10.61 10.62zm5.82-7.94c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.71.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.36-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65 0 1.56 1.14 3.07 1.3 3.28.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.89-.77 2.15-1.52.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37z" />
        </svg>
      </a>
    </div>
  );
}
