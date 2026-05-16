// Section 4: Live Statistics
function StatsLive() {
  const stats = [
    { value: 10000, suffix: '+', label: 'Delegates expected', desc: 'Heads of state · ministers · CEOs · investors', color: '#123B7A' },
    { value: 137, suffix: '',  label: 'Countries represented', desc: 'Across G20 · ISA · BRICS · Global South', color: '#2FA36B' },
    { value: 500, suffix: '+',  label: 'Exhibiting brands', desc: 'Across solar, hydrogen, storage & mobility', color: '#F26722' },
    { value: 32, suffix: ' Lakh Cr', label: 'INR · Investment interest', desc: 'Pre‑registered intent from sovereign + private LPs', color: '#2E9BE8' },
    { value: 1000, suffix: ' GW', label: 'Renewable vision', desc: 'India\'s installed clean capacity target', color: '#35C3D6' },
  ];
  return (
    <section style={{padding:'100px 0', position:'relative', background:'var(--navy)', color:'white', overflow:'hidden'}}>
      <div style={{position:'absolute', inset: 0, opacity: 0.5}}>
        <svg width="100%" height="100%" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1600 600">
          <defs>
            <radialGradient id="sg1"><stop offset="0%" stopColor="#35C3D6" stopOpacity="0.45"/><stop offset="100%" stopColor="#35C3D6" stopOpacity="0"/></radialGradient>
            <radialGradient id="sg2"><stop offset="0%" stopColor="#F26722" stopOpacity="0.35"/><stop offset="100%" stopColor="#F26722" stopOpacity="0"/></radialGradient>
            <pattern id="ng" x="0" y="0" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M48 0H0V48" fill="none" stroke="rgba(255,255,255,0.06)"/>
            </pattern>
          </defs>
          <rect width="1600" height="600" fill="url(#ng)"/>
          <circle cx="200" cy="120" r="320" fill="url(#sg1)"/>
          <circle cx="1400" cy="500" r="380" fill="url(#sg2)"/>
        </svg>
      </div>
      <Particles count={70} color="rgba(255,255,255,0.35)"/>

      <div className="container" style={{position:'relative'}}>
        <div style={{display:'flex', alignItems:'flex-end', justifyContent:'space-between', gap: 32, flexWrap:'wrap'}}>
          <div>
            <div className="divider-mark" style={{color:'rgba(255,255,255,0.6)', marginBottom: 20}}>
              <span style={{color:'#F26722', fontWeight:600}}>04</span>
              <span>Live · Updated continuously</span>
            </div>
            <h2 className="h-display" style={{fontSize:'clamp(36px, 4.8vw, 64px)', margin:0, maxWidth: 880}}>
              The numbers behind the world's largest <em style={{fontStyle:'normal', background:'linear-gradient(90deg,#35C3D6,#2FA36B)', WebkitBackgroundClip:'text', backgroundClip:'text', color:'transparent'}}>renewable convening</em>.
            </h2>
          </div>
          <div className="chip" style={{background:'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.15)', color:'white'}}>
            <span className="dot live"/> Refreshed 18 seconds ago
          </div>
        </div>

        <div style={{marginTop: 64, display:'grid', gridTemplateColumns:'repeat(5, 1fr)', gap: 16}} className="stats-grid">
          {stats.map((s, i) => <Counter key={i} {...s} delay={i*120}/>)}
        </div>

        <div style={{marginTop: 60, display:'grid', gridTemplateColumns:'1.4fr 1fr', gap: 18}} className="stats-strip">
          <div style={{
            padding: 24, borderRadius: 22, background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.10)', backdropFilter:'blur(10px)',
          }}>
            <div className="mono" style={{fontSize: 10, letterSpacing:'0.2em', color:'rgba(255,255,255,0.6)'}}>DELEGATE COMPOSITION · LIVE</div>
            <div style={{marginTop: 16, display:'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6}}>
              {[
                ['Government', 28, '#35C3D6'],
                ['Corporates', 34, '#F26722'],
                ['Investors', 18, '#2FA36B'],
                ['Academia', 9, '#9FB6D7'],
                ['Media', 11, '#F58A4E'],
              ].map(([l, v, c]) => (
                <div key={l}>
                  <div style={{height: 8, background:'rgba(255,255,255,0.10)', borderRadius: 8, overflow:'hidden'}}>
                    <div style={{width: `${v*2.6}%`, height:'100%', background: c, borderRadius: 8}}/>
                  </div>
                  <div style={{marginTop: 8, fontSize: 11, color:'rgba(255,255,255,0.85)'}}>{l}</div>
                  <div className="mono" style={{fontSize: 11, color: c, marginTop: 2}}>{v}%</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{
            padding: 24, borderRadius: 22, background: 'rgba(255,255,255,0.05)',
            border:'1px solid rgba(255,255,255,0.10)', backdropFilter:'blur(10px)',
            display:'flex', alignItems:'center', gap: 18,
          }}>
            <div style={{
              flexShrink: 0, width: 64, height: 64, borderRadius: 18,
              background:'linear-gradient(135deg, #F26722 0%, #F58A4E 100%)',
              display:'flex', alignItems:'center', justifyContent:'center', color:'white'
            }}>
              <Icon.Globe/>
            </div>
            <div>
              <div className="display" style={{fontWeight:600, fontSize: 18}}>Top inbound delegations</div>
              <div style={{marginTop: 8, fontSize: 12, color:'rgba(255,255,255,0.7)'}}>
                🇺🇸 USA · 🇩🇪 Germany · 🇯🇵 Japan · 🇫🇷 France · 🇦🇪 UAE · 🇧🇷 Brazil · 🇦🇺 Australia · 🇿🇦 South Africa
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 980px) { .stats-grid { grid-template-columns: repeat(2, 1fr) !important; } .stats-strip { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

function Counter({ value, suffix, label, desc, color, delay }) {
  const [n, setN] = React.useState(0);
  const ref = React.useRef();
  React.useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        const dur = 1600 + delay;
        const start = performance.now();
        const animate = (t) => {
          const p = Math.min(1, (t - start - delay) / 1600);
          const eased = p < 0 ? 0 : 1 - Math.pow(1-p, 3);
          setN(Math.round(value * eased));
          if (p < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
        obs.disconnect();
      }
    }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value, delay]);
  return (
    <div ref={ref} style={{
      padding: 24, borderRadius: 22,
      background: 'rgba(255,255,255,0.04)',
      border: '1px solid rgba(255,255,255,0.10)',
      backdropFilter: 'blur(10px)',
      position:'relative', overflow:'hidden',
    }}>
      <div style={{position:'absolute', top: 0, left: 0, right: 0, height: 2, background: color, opacity: 0.6}}/>
      <div className="display" style={{fontWeight: 700, fontSize: 'clamp(36px, 4vw, 56px)', letterSpacing:'-0.04em', color:'white', lineHeight: 1}}>
        {n.toLocaleString('en-IN')}<span style={{fontSize:'0.55em', color, fontWeight: 600}}>{suffix}</span>
      </div>
      <div className="display" style={{marginTop: 12, fontWeight: 600, fontSize: 14, color:'white'}}>{label}</div>
      <div style={{marginTop: 6, fontSize: 12, color:'rgba(255,255,255,0.6)', lineHeight: 1.4}}>{desc}</div>
    </div>
  );
}

Object.assign(window, { StatsLive });
