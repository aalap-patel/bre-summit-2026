// Section 9: Media Hub
function MediaHub() {
  const updates = [
    { time:'2 min ago', tag:'PLENARY', title:'PM India to deliver inaugural address at 09:00 IST', color:'#F26722' },
    { time:'18 min ago', tag:'ISA', title:'ISA welcomes 4 new member states ahead of 8th Assembly', color:'#2FA36B' },
    { time:'42 min ago', tag:'INVESTMENT', title:'Mubadala signals USD 4 B intent into India hydrogen', color:'#2E9BE8' },
    { time:'1 hr ago', tag:'STARTUP', title:'12 founders shortlisted for Series A pitch arena', color:'#9C6CFF' },
    { time:'2 hr ago', tag:'PRESS', title:'Media accreditation extended for international press', color:'#35C3D6' },
  ];
  const social = [
    { handle:'@MNRE_India', msg:'Honoured to host #BRESummit2026 — the world\'s largest convening on the renewable transition.', likes: '12.4K' },
    { handle:'@ISA_HQ', msg:'124 nations. One Sun. One World. One Grid. See you in Delhi.', likes: '8.7K' },
    { handle:'@IRENA', msg:'The roadmap to 1,000 GW is being authored in Delhi this October. #BRESummit2026', likes: '6.2K' },
    { handle:'@WorldBank', msg:'Climate finance architecture for the Global South — a track to watch.', likes: '4.1K' },
  ];

  return (
    <section id="media" style={{padding:'120px 0', background:'var(--bg)'}}>
      <div className="container">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', gap: 24, flexWrap:'wrap'}}>
          <SectionHeader index="09" label="Media Hub" title={<>The official newsroom for the world's largest renewable convening.</>}/>
          <div className="cluster">
            <button className="btn btn-line" style={{padding:'12px 18px', fontSize: 13}}>Press accreditation</button>
            <button className="btn btn-dark" style={{padding:'12px 18px', fontSize: 13}}>Newsroom <Icon.Arrow/></button>
          </div>
        </div>

        <div style={{marginTop: 48, display:'grid', gridTemplateColumns:'1.4fr 1fr', gap: 18}} className="media-grid">
          {/* Livestream */}
          <div style={{
            position:'relative',
            borderRadius: 24, overflow:'hidden',
            background:'linear-gradient(135deg, #123B7A 0%, #0A2552 100%)',
            color:'white',
            minHeight: 380,
          }}>
            <div style={{position:'absolute', inset: 0, opacity: 0.5}}>
              <svg width="100%" height="100%" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">
                <defs>
                  <radialGradient id="ms"><stop offset="0%" stopColor="#35C3D6" stopOpacity="0.6"/><stop offset="100%" stopColor="#35C3D6" stopOpacity="0"/></radialGradient>
                </defs>
                <circle cx="650" cy="100" r="200" fill="url(#ms)"/>
                <path d="M 0 280 C 200 240, 400 320, 800 270" stroke="#2FA36B" strokeWidth="1" fill="none" opacity="0.5" className="energy-line"/>
                <path d="M 0 320 C 250 280, 500 350, 800 310" stroke="#35C3D6" strokeWidth="1" fill="none" opacity="0.5" className="energy-line"/>
              </svg>
            </div>

            <div style={{position:'relative', padding: 28, height:'100%', display:'flex', flexDirection:'column', justifyContent:'space-between', minHeight: 380}}>
              <div className="cluster">
                <span style={{
                  padding:'4px 10px', borderRadius: 999, background:'#E5484D', color:'white',
                  fontSize: 10, fontFamily:'JetBrains Mono', letterSpacing:'0.15em', fontWeight: 600,
                  display:'inline-flex', alignItems:'center', gap: 6,
                }}><span style={{width: 6, height: 6, borderRadius:'50%', background:'white'}}/> LIVE</span>
                <span className="mono" style={{fontSize: 11, color:'rgba(255,255,255,0.7)', letterSpacing:'0.15em'}}>ISA 8TH ASSEMBLY · DELHI</span>
              </div>

              <div>
                <div className="eyebrow" style={{color:'rgba(255,255,255,0.7)', marginBottom: 14}}>STREAMING NOW · 32 LANGUAGES</div>
                <h3 className="h-display" style={{fontSize: 36, margin:0, color:'white'}}>One Sun. One World.<br/>One Grid.</h3>
                <p style={{marginTop: 14, fontSize: 14, color:'rgba(255,255,255,0.75)', maxWidth: 480}}>
                  Director‑General ISA opens the 8th General Assembly with 124 member nations convening on the binding interconnection framework.
                </p>

                <div className="cluster" style={{marginTop: 22}}>
                  <button className="btn btn-primary" style={{padding:'12px 20px', fontSize: 13}}>
                    <Icon.Play/> Watch live
                  </button>
                  <div className="cluster" style={{gap: 6, color:'rgba(255,255,255,0.7)', fontSize: 12}}>
                    <span style={{width: 6, height: 6, borderRadius:'50%', background:'#2FA36B'}}/>
                    <span>184,302 viewers worldwide</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Live updates */}
          <div style={{
            background:'white', border:'1px solid var(--line)', borderRadius: 24, padding: 22,
          }}>
            <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 18}}>
              <div className="display" style={{fontWeight: 600, fontSize: 16, color:'var(--ink)'}}>Live updates</div>
              <span className="chip" style={{fontSize: 11}}><span className="dot live"/> Auto‑refresh</span>
            </div>
            <div style={{display:'grid', gap: 8}}>
              {updates.map((u, i) => (
                <div key={i} style={{
                  display:'flex', gap: 14, padding:'12px 0',
                  borderBottom: i < updates.length -1 ? '1px solid var(--line)' : 'none',
                }}>
                  <div style={{flexShrink: 0, width: 70, textAlign:'right'}}>
                    <div className="mono" style={{fontSize: 10, color: u.color, letterSpacing:'0.15em'}}>{u.tag}</div>
                    <div className="mono" style={{fontSize: 10, color:'var(--ink-soft)', marginTop: 2}}>{u.time}</div>
                  </div>
                  <div style={{flex: 1, fontSize: 13, lineHeight: 1.45, color:'var(--ink)'}}>{u.title}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Gallery + social wall */}
        <div style={{marginTop: 18, display:'grid', gridTemplateColumns:'1.4fr 1fr', gap: 18}} className="media-grid">
          {/* Gallery */}
          <div>
            <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 14}}>
              <div className="eyebrow">Gallery · 2025 edition</div>
              <a href="#" style={{fontSize: 12, color:'var(--navy)', fontWeight: 500}}>View all 1,284 photos →</a>
            </div>
            <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap: 10}} className="gallery-grid">
              {Array.from({length: 8}).map((_, i) => <GalleryTile key={i} index={i}/>)}
            </div>
          </div>

          {/* Social wall */}
          <div style={{background:'white', border:'1px solid var(--line)', borderRadius: 24, padding: 22}}>
            <div className="display" style={{fontWeight: 600, fontSize: 16, color:'var(--ink)', marginBottom: 18}}>Social wall</div>
            <div style={{display:'grid', gap: 12}}>
              {social.map((s, i) => (
                <div key={i} style={{
                  padding:'14px 16px', borderRadius: 14,
                  background:'#F7F6F2', border:'1px solid var(--line)',
                }}>
                  <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                    <div className="display" style={{fontWeight: 600, fontSize: 13, color:'var(--navy)'}}>{s.handle}</div>
                    <div className="mono" style={{fontSize: 11, color:'var(--ink-soft)'}}>♥ {s.likes}</div>
                  </div>
                  <div style={{marginTop: 6, fontSize: 13, color:'var(--ink)', lineHeight: 1.4}}>{s.msg}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 980px) {
          .media-grid { grid-template-columns: 1fr !important; }
          .gallery-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}

// Procedurally generated photo placeholder — abstract gradient + tag overlay
function GalleryTile({ index }) {
  const gradients = [
    ['#F26722', '#F58A4E'],
    ['#123B7A', '#2E9BE8'],
    ['#2FA36B', '#35C3D6'],
    ['#9C6CFF', '#35C3D6'],
    ['#123B7A', '#0A2552'],
    ['#F58A4E', '#9C6CFF'],
    ['#35C3D6', '#2FA36B'],
    ['#2E9BE8', '#123B7A'],
  ];
  const [a, b] = gradients[index % gradients.length];
  const labels = ['Plenary','Pavilion','ISA','Hydrogen','Solar','Startup','Mobility','Closing'];
  return (
    <div style={{
      position:'relative',
      aspectRatio:'1 / 1',
      borderRadius: 14,
      overflow:'hidden',
      background: `linear-gradient(135deg, ${a} 0%, ${b} 100%)`,
      cursor:'pointer',
    }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{position:'absolute', inset: 0, width:'100%', height:'100%', opacity: 0.5}}>
        <defs>
          <pattern id={`g-${index}`} x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M10 0H0V10" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100" height="100" fill={`url(#g-${index})`}/>
        {index % 3 === 0 && <circle cx="60" cy="30" r="25" fill="rgba(255,255,255,0.18)"/>}
        {index % 3 === 1 && <path d="M0 70 C 30 60, 50 80, 100 65 L 100 100 L 0 100 Z" fill="rgba(255,255,255,0.18)"/>}
        {index % 3 === 2 && <path d="M40 100 L 50 40 L 60 100 Z" fill="rgba(255,255,255,0.22)"/>}
      </svg>
      <div style={{position:'absolute', bottom: 10, left: 12, right: 12, display:'flex', justifyContent:'space-between', color:'white'}}>
        <span className="mono" style={{fontSize: 10, letterSpacing:'0.15em', opacity: 0.9}}>{labels[index].toUpperCase()}</span>
        <span className="mono" style={{fontSize: 10, opacity: 0.7}}>25/{String(index+1).padStart(3,'0')}</span>
      </div>
    </div>
  );
}

Object.assign(window, { MediaHub });
