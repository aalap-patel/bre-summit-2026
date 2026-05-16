// Hero — Global Renewable Energy Command Center feel
function Hero({ onOpenRegister }) {
  return (
    <section id="top" style={{
      position:'relative',
      minHeight: '100vh',
      paddingTop: 120,
      paddingBottom: 80,
      overflow:'hidden',
      background: 'linear-gradient(180deg, #F7F6F2 0%, #ECF1F8 60%, #E5EEF8 100%)',
    }}>
      <RenewableBackdrop/>
      <Particles count={60}/>
      <HeroLandscape/>

      <div className="container" style={{position:'relative', zIndex: 2}}>
        <div style={{display:'grid', gridTemplateColumns:'minmax(0, 1fr) 380px', gap: 48, alignItems:'flex-start'}} className="hero-grid">
          <div>
            <div className="cluster" style={{marginBottom: 28}}>
              <div className="chip"><span className="dot live"/> LIVE · ISA Assembly streaming</div>
              <div className="chip"><Icon.Globe/> 137 nations confirmed</div>
            </div>
            <h1 className="h-display" style={{fontSize: 'clamp(48px, 7.4vw, 112px)', margin: 0, color:'var(--ink)'}}>
              Bharat Powers <br/>
              the <em style={{
                fontStyle:'normal',
                background:'linear-gradient(120deg, #2FA36B 0%, #35C3D6 45%, #F26722 100%)',
                WebkitBackgroundClip:'text', backgroundClip:'text', color:'transparent',
              }}>Renewable World</em>
            </h1>
            <p style={{
              marginTop: 28, maxWidth: 620, fontSize: 19, lineHeight: 1.55,
              color: 'var(--ink-soft)', fontWeight: 400,
            }}>
              The world's largest convergence of heads of state, ministers, sovereign funds, and clean‑energy innovators — convened in New Delhi to architect the trillion‑dollar transition.
            </p>

            <div className="cluster" style={{marginTop: 36, gap: 12}}>
              <button onClick={onOpenRegister} className="btn btn-primary" style={{padding:'16px 24px', fontSize:15}}>
                Register Now <Icon.Arrow/>
              </button>
              <a href="#programme" className="btn btn-dark" style={{padding:'16px 22px', fontSize:14}}>
                Explore Agenda
              </a>
              <a href="#exhibition" className="btn btn-ghost" style={{padding:'16px 22px', fontSize:14}}>
                Become Exhibitor
              </a>
              <a href="#contact" className="btn btn-line" style={{padding:'16px 22px', fontSize:14}}>
                Become Sponsor
              </a>
            </div>

            <div style={{marginTop: 56, display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap: 8}} className="hero-stats">
              {[
                ['DELEGATES', '10,000+'],
                ['NATIONS', '137'],
                ['EXHIBITORS', '500+'],
                ['GW VISION', '1,000'],
              ].map(([l,v]) => (
                <div key={l}>
                  <div className="mono" style={{fontSize:10, letterSpacing:'0.2em', color:'var(--ink-soft)'}}>{l}</div>
                  <div className="display" style={{fontSize: 28, fontWeight: 700, color:'var(--navy)', marginTop: 4, letterSpacing:'-0.03em'}}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{display:'grid', gap: 16}} className="hero-side">
            <EventMetaCard/>
            <CountdownCard/>
            <NetworkPulseCard/>
          </div>
        </div>
      </div>

      {/* scroll cue */}
      <div style={{
        position:'absolute', left:'50%', bottom: 28, transform:'translateX(-50%)',
        zIndex: 2, display:'flex', flexDirection:'column', alignItems:'center', gap: 6,
        color:'var(--ink-soft)', fontFamily:'JetBrains Mono', fontSize: 10, letterSpacing:'0.2em',
      }}>
        <span>SCROLL</span>
        <Icon.ArrowDown style={{animation:'floaty 2s ease-in-out infinite'}}/>
      </div>

      <style>{`
        @media (max-width: 1100px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-side { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 720px) {
          .hero-side { grid-template-columns: 1fr; }
          .hero-stats { grid-template-columns: repeat(2, 1fr) !important; gap: 18px !important; }
        }
      `}</style>
    </section>
  );
}

// Subtle landscape silhouette: rolling hills + wind turbines
function HeroLandscape() {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice"
      style={{position:'absolute', inset:0, width:'100%', height:'100%', zIndex:1}} aria-hidden="true">
      <defs>
        <linearGradient id="hill1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#123B7A" stopOpacity="0.10"/>
          <stop offset="100%" stopColor="#123B7A" stopOpacity="0.04"/>
        </linearGradient>
        <linearGradient id="hill2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2FA36B" stopOpacity="0.16"/>
          <stop offset="100%" stopColor="#2FA36B" stopOpacity="0.04"/>
        </linearGradient>
      </defs>
      <path d="M0 720 C 200 660, 360 720, 560 700 S 920 660, 1180 700 S 1500 720, 1600 700 L1600 900 L0 900 Z" fill="url(#hill1)"/>
      <path d="M0 780 C 240 740, 460 790, 720 770 S 1180 740, 1600 780 L1600 900 L0 900 Z" fill="url(#hill2)"/>

      {/* turbines */}
      {[{x:170, y:710, s:1}, {x:420, y:700, s:0.85}, {x:1200, y:705, s:0.9}, {x:1420, y:715, s:0.7}].map((t,i)=> (
        <g key={i} transform={`translate(${t.x},${t.y}) scale(${t.s})`} opacity="0.55">
          <rect x="-1.2" y="0" width="2.4" height="90" fill="#123B7A"/>
          <g style={{transformOrigin:`0px 0px`, animation:`spin ${6+i*2}s linear infinite`}}>
            <path d="M0 0 L0 -52 L4 -56 L0 0 Z" fill="#123B7A"/>
            <path d="M0 0 L45 26 L46 22 L0 0 Z" fill="#123B7A"/>
            <path d="M0 0 L-45 26 L-46 22 L0 0 Z" fill="#123B7A"/>
            <circle r="2.5" fill="#F26722"/>
          </g>
        </g>
      ))}

      {/* solar panels small */}
      <g transform="translate(720, 760)" opacity="0.45">
        {[0,1,2,3,4].map(i => (
          <g key={i} transform={`translate(${i*22}, 0) skewX(-25)`}>
            <rect width="18" height="10" fill="#123B7A"/>
            <line x1="6" x2="6" y1="0" y2="10" stroke="#F7F6F2" strokeWidth="0.4"/>
            <line x1="12" x2="12" y1="0" y2="10" stroke="#F7F6F2" strokeWidth="0.4"/>
          </g>
        ))}
      </g>
    </svg>
  );
}

function EventMetaCard() {
  return (
    <div className="glass" style={{borderRadius: 22, padding: 22}}>
      <div className="eyebrow" style={{marginBottom: 12}}>Edition · IV</div>
      <div className="display" style={{fontSize: 22, fontWeight: 700, color:'var(--navy)', lineHeight: 1.15}}>
        Bharat Mandapam<br/>New Delhi · India
      </div>
      <div style={{margin:'18px 0 14px', height: 1, background:'var(--line)'}}/>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div>
          <div className="mono" style={{fontSize: 10, letterSpacing:'0.2em', color:'var(--ink-soft)'}}>DATES</div>
          <div className="display" style={{fontWeight: 600, fontSize: 16, marginTop: 4, color:'var(--ink)'}}>14 — 17 Oct 2026</div>
        </div>
        <div style={{textAlign:'right'}}>
          <div className="mono" style={{fontSize: 10, letterSpacing:'0.2em', color:'var(--ink-soft)'}}>UTC</div>
          <div className="display" style={{fontWeight: 600, fontSize: 16, marginTop: 4, color:'var(--ink)'}}>+5:30 IST</div>
        </div>
      </div>
    </div>
  );
}

function CountdownCard() {
  const target = React.useMemo(() => new Date('2026-10-14T09:00:00+05:30').getTime(), []);
  const [now, setNow] = React.useState(Date.now());
  React.useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, target - now);
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  const fmt = (n) => String(n).padStart(2, '0');

  return (
    <div className="glass-dark" style={{borderRadius: 22, padding: 22, position:'relative', overflow:'hidden'}}>
      <div style={{position:'absolute', inset: 0, opacity: 0.4, pointerEvents:'none'}}>
        <svg viewBox="0 0 400 200" preserveAspectRatio="none" style={{width:'100%', height:'100%'}}>
          <defs><radialGradient id="cg"><stop offset="0%" stopColor="#35C3D6" stopOpacity="0.6"/><stop offset="100%" stopColor="#35C3D6" stopOpacity="0"/></radialGradient></defs>
          <circle cx="350" cy="40" r="120" fill="url(#cg)"/>
        </svg>
      </div>
      <div className="eyebrow" style={{color: '#9FB6D7', marginBottom: 12, position:'relative'}}>Convening in</div>
      <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap: 10, position:'relative'}}>
        {[['D', d], ['H', h], ['M', m], ['S', s]].map(([l, v]) => (
          <div key={l} style={{textAlign:'center', background:'rgba(255,255,255,0.06)', borderRadius: 12, padding: '12px 0'}}>
            <div className="display" style={{fontWeight: 700, fontSize: 26, color:'white', letterSpacing:'-0.03em', fontVariantNumeric:'tabular-nums'}}>{fmt(v)}</div>
            <div className="mono" style={{fontSize: 9, letterSpacing:'0.2em', color:'rgba(255,255,255,0.55)', marginTop: 4}}>{l === 'D' ? 'DAYS' : l === 'H' ? 'HRS' : l === 'M' ? 'MIN' : 'SEC'}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NetworkPulseCard() {
  return (
    <div className="glass" style={{borderRadius: 22, padding: 18, display:'flex', gap: 14, alignItems:'center'}}>
      <div style={{position:'relative', width: 56, height: 56, flexShrink: 0}}>
        <svg viewBox="0 0 56 56" width="56" height="56">
          <circle cx="28" cy="28" r="22" fill="none" stroke="rgba(18,59,122,0.15)" strokeWidth="1"/>
          <circle cx="28" cy="28" r="22" fill="none" stroke="#2FA36B" strokeWidth="2.5" strokeDasharray="138" strokeDashoffset="38" transform="rotate(-90 28 28)"/>
          <text x="28" y="32" textAnchor="middle" className="display" style={{fontWeight:700, fontSize: 13, fill:'var(--navy)'}}>73%</text>
        </svg>
      </div>
      <div>
        <div className="display" style={{fontWeight: 600, fontSize: 14, color:'var(--navy)'}}>Capacity filling fast</div>
        <div style={{fontSize: 12, color:'var(--ink-soft)', marginTop: 2}}>7,318 of 10,000 delegate seats confirmed</div>
      </div>
    </div>
  );
}

Object.assign(window, { Hero });
