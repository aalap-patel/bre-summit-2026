// Section 6: Exhibition Experience
function Exhibition() {
  const pavilions = [
    {
      key: 'solar', name: 'Solar Pavilion', hall: 'Hall A',
      exhibitors: 142, area: '18,400 sqm', color: '#F26722',
      blurb: 'Module manufacturing, BIPV, agrivoltaics, floating solar, concentrated solar power.',
      anchors: ['Adani Solar', 'First Solar', 'JinkoSolar', 'Vikram Solar'],
      icon: <Icon.Sun/>,
    },
    {
      key: 'h2', name: 'Hydrogen Pavilion', hall: 'Hall B',
      exhibitors: 86, area: '12,600 sqm', color: '#35C3D6',
      blurb: 'Electrolysers, fuel cells, storage, derivatives, transport infrastructure.',
      anchors: ['Reliance H2', 'Siemens Energy', 'Linde', 'Cummins'],
      icon: <Icon.H2/>,
    },
    {
      key: 'storage', name: 'Storage Pavilion', hall: 'Hall C',
      exhibitors: 78, area: '9,800 sqm', color: '#2FA36B',
      blurb: 'Lithium, sodium‑ion, flow, gravity, thermal & pumped storage.',
      anchors: ['Tata Power', 'Fluence', 'CATL', 'Form Energy'],
      icon: <Icon.Bolt/>,
    },
    {
      key: 'grid', name: 'Smart Grid Pavilion', hall: 'Hall D',
      exhibitors: 64, area: '8,200 sqm', color: '#2E9BE8',
      blurb: 'HVDC, transmission, distribution automation, AI‑led grid orchestration.',
      anchors: ['POWERGRID', 'Hitachi Energy', 'ABB', 'GE Vernova'],
      icon: <Icon.Grid/>,
    },
    {
      key: 'mobility', name: 'Mobility Pavilion', hall: 'Hall E',
      exhibitors: 92, area: '14,100 sqm', color: '#123B7A',
      blurb: 'EV platforms, charging infrastructure, e‑mobility, green logistics.',
      anchors: ['Tata Motors', 'Ola Electric', 'BYD', 'Mahindra'],
      icon: <Icon.Car/>,
    },
    {
      key: 'climate', name: 'Climate Tech Pavilion', hall: 'Hall F',
      exhibitors: 38, area: '5,400 sqm', color: '#9C6CFF',
      blurb: 'Carbon removal, MRV platforms, climate AI, biodiversity tech.',
      anchors: ['Climeworks', 'Pachama', 'Watershed', 'Boomitra'],
      icon: <Icon.Leaf/>,
    },
  ];
  const [active, setActive] = React.useState('solar');
  const a = pavilions.find(p => p.key === active);

  return (
    <section id="exhibition" style={{padding:'120px 0', background:'linear-gradient(180deg, #ECF1F8 0%, #F7F6F2 100%)', position:'relative'}}>
      <div className="container">
        <div style={{display:'flex', alignItems:'flex-end', justifyContent:'space-between', gap: 24, flexWrap:'wrap'}}>
          <SectionHeader index="06" label="Exhibition Experience" title={<>Six pavilions. 85,000 square metres. <em style={{fontStyle:'normal', color:'var(--orange)'}}>One floor.</em></>}/>
          <div className="cluster">
            <button className="btn btn-dark" style={{padding:'12px 18px', fontSize: 13}}>Become Exhibitor <Icon.Arrow/></button>
            <button className="btn btn-line" style={{padding:'12px 18px', fontSize: 13}}>Download floor plan</button>
          </div>
        </div>

        {/* Pavilion cards row */}
        <div className="pavilion-row scroll-x" style={{
          marginTop: 48,
          display:'grid', gridAutoFlow:'column',
          gridAutoColumns: 'minmax(260px, 1fr)',
          gap: 14, paddingBottom: 8,
        }}>
          {pavilions.map(p => (
            <button key={p.key} onClick={()=>setActive(p.key)} style={{
              border:'none', cursor:'pointer', textAlign:'left',
              padding: 24, borderRadius: 20,
              background: active === p.key ? p.color : 'white',
              color: active === p.key ? 'white' : 'var(--ink)',
              border_: active === p.key ? 'none' : `1px solid var(--line)`,
              transition:'.3s',
              transform: active === p.key ? 'translateY(-4px)' : 'translateY(0)',
              boxShadow: active === p.key ? `0 24px 50px -24px ${p.color}80` : '0 1px 2px rgba(18,59,122,0.04)',
              position:'relative', overflow:'hidden',
            }}>
              <div style={{display:'flex', alignItems:'center', gap: 8}}>
                <span style={{
                  width: 36, height: 36, borderRadius: 10,
                  background: active === p.key ? 'rgba(255,255,255,0.18)' : `${p.color}15`,
                  color: active === p.key ? 'white' : p.color,
                  display:'flex', alignItems:'center', justifyContent:'center',
                }}>{p.icon}</span>
                <div className="mono" style={{fontSize: 10, letterSpacing:'0.2em', opacity: 0.75}}>{p.hall.toUpperCase()}</div>
              </div>
              <div className="display" style={{fontWeight: 600, fontSize: 20, marginTop: 18, letterSpacing:'-0.02em'}}>{p.name}</div>
              <div style={{display:'flex', alignItems:'center', gap: 14, marginTop: 16, fontSize: 12, opacity: 0.85}}>
                <span className="mono">{p.exhibitors} exhibitors</span>
                <span style={{width: 3, height: 3, borderRadius:'50%', background:'currentColor', opacity: 0.5}}/>
                <span className="mono">{p.area}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Detail panel */}
        <div style={{
          marginTop: 24,
          background: 'white',
          borderRadius: 28,
          padding: 0,
          border: '1px solid var(--line)',
          display:'grid', gridTemplateColumns:'1fr 1fr',
          minHeight: 380,
          overflow:'hidden',
        }} className="exhibit-detail">
          <div style={{padding: 40, display:'flex', flexDirection:'column', justifyContent:'space-between'}}>
            <div>
              <div className="eyebrow" style={{color: a.color, marginBottom: 14}}>{a.hall} · Pavilion</div>
              <h3 className="h-display" style={{fontSize: 'clamp(28px, 3.4vw, 44px)', margin: 0, color:'var(--navy)'}}>{a.name}</h3>
              <p style={{marginTop: 18, fontSize: 16, lineHeight: 1.6, color:'var(--ink-soft)', maxWidth: 480}}>{a.blurb}</p>
              <div style={{display:'flex', gap: 28, marginTop: 28}}>
                <div>
                  <div className="display" style={{fontWeight: 700, fontSize: 32, color: a.color, letterSpacing:'-0.03em'}}>{a.exhibitors}</div>
                  <div className="mono" style={{fontSize: 10, letterSpacing:'0.2em', color:'var(--ink-soft)', marginTop: 4}}>EXHIBITORS</div>
                </div>
                <div>
                  <div className="display" style={{fontWeight: 700, fontSize: 32, color: a.color, letterSpacing:'-0.03em'}}>{a.area}</div>
                  <div className="mono" style={{fontSize: 10, letterSpacing:'0.2em', color:'var(--ink-soft)', marginTop: 4}}>FLOOR AREA</div>
                </div>
              </div>
            </div>
            <div style={{marginTop: 28}}>
              <div className="eyebrow" style={{marginBottom: 10}}>Anchor exhibitors</div>
              <div className="cluster">
                {a.anchors.map(x => <span key={x} className="chip">{x}</span>)}
              </div>
            </div>
          </div>

          {/* visual hall */}
          <div style={{position:'relative', background: `linear-gradient(135deg, ${a.color}14 0%, ${a.color}05 100%)`, overflow:'hidden'}}>
            <PavilionVisual color={a.color} icon={a.icon}/>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 880px) { .exhibit-detail { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

function PavilionVisual({ color, icon }) {
  // schematic top-down hall layout: aisles + booths
  const booths = [];
  for (let r = 0; r < 6; r++) for (let c = 0; c < 8; c++) {
    booths.push({ r, c, alt: (r+c)%2 === 0 });
  }
  return (
    <div style={{position:'absolute', inset: 0, padding: 36}}>
      <div style={{
        position:'absolute', top: 30, right: 30, zIndex: 2,
        width: 64, height: 64, borderRadius: 18,
        background: color, color:'white',
        display:'flex', alignItems:'center', justifyContent:'center',
        boxShadow: `0 20px 40px -20px ${color}`,
      }}>{icon}</div>
      <svg viewBox="0 0 400 300" style={{width:'100%', height:'100%'}} preserveAspectRatio="xMidYMid meet">
        <defs>
          <pattern id={`floor-${color.slice(1)}`} x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" stroke={color} strokeOpacity="0.12" fill="none"/>
          </pattern>
        </defs>
        <rect x="20" y="20" width="360" height="260" fill={`url(#floor-${color.slice(1)})`} stroke={color} strokeOpacity="0.3" strokeWidth="1" rx="6"/>
        {booths.map((b, i) => (
          <rect key={i} x={50 + b.c*40} y={50 + b.r*30} width="32" height="22" rx="3"
            fill={b.alt ? color : 'white'} stroke={color} strokeOpacity="0.5"
            opacity={b.alt ? 0.85 : 1}/>
        ))}
        {/* aisles */}
        <line x1="50" x2="370" y1="115" y2="115" stroke={color} strokeOpacity="0.25" strokeDasharray="2 4"/>
        <line x1="50" x2="370" y1="205" y2="205" stroke={color} strokeOpacity="0.25" strokeDasharray="2 4"/>
        {/* entrance arrow */}
        <g transform="translate(200, 290)">
          <path d="M-12 -8 L0 0 L-12 8" stroke={color} strokeWidth="1.4" fill="none"/>
          <text x="-32" y="-12" className="mono" style={{fontSize: 9, fill: color}}>MAIN ENTRY</text>
        </g>
      </svg>
    </div>
  );
}

Object.assign(window, { Exhibition });
