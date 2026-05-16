function Nav({ onOpenRegister }) {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const items = [
    ['About', '#leadership'],
    ['Ecosystem', '#ecosystem'],
    ['Programme', '#programme'],
    ['Exhibition', '#exhibition'],
    ['Network', '#network'],
    ['Venue', '#venue'],
    ['Media', '#media'],
  ];
  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 80,
      padding: scrolled ? '10px 0' : '18px 0',
      transition: 'padding .3s ease',
    }}>
      <div className="container">
        <div className="glass" style={{
          display:'flex', alignItems:'center', justifyContent:'space-between',
          padding: '10px 14px 10px 22px',
          borderRadius: 999,
        }}>
          <a href="#top" style={{display:'flex', alignItems:'center', gap:12, textDecoration:'none', color:'var(--ink)'}}>
            <img src={(window.__resources && window.__resources.logo) || "assets/bre-logo.svg"} alt="BRE Summit 2026" style={{height: 38, width:'auto', display:'block'}}/>
          </a>
          <nav className="desktop-nav" style={{display:'flex', gap: 4}}>
            {items.map(([label, href]) => (
              <a key={label} href={href} style={{
                padding: '8px 14px',
                fontSize: 13, fontWeight: 500,
                color: 'var(--ink)', textDecoration: 'none',
                borderRadius: 999,
                transition: 'background .2s',
              }} onMouseEnter={e=>e.currentTarget.style.background='rgba(18,59,122,0.06)'}
                 onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                {label}
              </a>
            ))}
          </nav>
          <div className="cluster" style={{gap: 8}}>
            <button className="btn btn-line" style={{padding:'10px 14px', fontSize:12}} aria-label="Search">
              <Icon.Search/> <span className="search-label">Search</span>
            </button>
            <button className="btn btn-primary" style={{padding:'10px 18px', fontSize:13}} onClick={onOpenRegister}>
              Register <Icon.Arrow/>
            </button>
            <button className="btn btn-ghost mobile-only" onClick={()=>setOpen(o=>!o)} style={{padding:10}} aria-label="Menu">
              {open ? <Icon.Close/> : <Icon.Menu/>}
            </button>
          </div>
        </div>
        {open && (
          <div className="glass" style={{marginTop: 10, padding: 14, borderRadius: 22, display:'grid', gap: 6}}>
            {items.map(([label, href]) => (
              <a key={label} href={href} onClick={()=>setOpen(false)} style={{padding:'10px 12px', color:'var(--ink)', textDecoration:'none', fontSize:14, borderRadius:12}}>
                {label}
              </a>
            ))}
          </div>
        )}
      </div>
      <style>{`
        @media (max-width: 920px) {
          .desktop-nav { display: none !important; }
          .search-label { display: none; }
        }
        @media (min-width: 921px) {
          .mobile-only { display: none !important; }
        }
      `}</style>
    </header>
  );
}

function Logo() {
  return (
    <svg width="36" height="36" viewBox="0 0 40 40" aria-hidden="true">
      <defs>
        <linearGradient id="lgo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2FA36B"/>
          <stop offset="60%" stopColor="#35C3D6"/>
          <stop offset="100%" stopColor="#123B7A"/>
        </linearGradient>
      </defs>
      <circle cx="20" cy="20" r="18" fill="none" stroke="url(#lgo)" strokeWidth="1.6"/>
      <circle cx="20" cy="20" r="11" fill="none" stroke="rgba(18,59,122,0.3)" strokeWidth="1" strokeDasharray="2 3"/>
      <circle cx="20" cy="20" r="4.5" fill="#F26722"/>
      <circle cx="20" cy="2" r="2" fill="#2FA36B"/>
      <circle cx="38" cy="26" r="1.6" fill="#35C3D6"/>
    </svg>
  );
}

// Floating CTA — appears after hero
function FloatingCTA({ onOpen }) {
  const [show, setShow] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div style={{
      position:'fixed', right: 22, bottom: 22, zIndex: 70,
      transform: show ? 'translateY(0)' : 'translateY(140%)',
      opacity: show ? 1 : 0,
      transition: 'transform .4s ease, opacity .4s ease',
      pointerEvents: show ? 'auto' : 'none',
    }}>
      <button onClick={onOpen} className="btn btn-primary" style={{padding:'16px 22px', fontSize:14, boxShadow:'0 20px 50px -16px rgba(242,103,34,0.6)'}}>
        <Icon.Bolt/> Register Now
      </button>
    </div>
  );
}

Object.assign(window, { Nav, Logo, FloatingCTA });
