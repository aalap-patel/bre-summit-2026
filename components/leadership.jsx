// Section 2: Global Energy Leadership — interactive storytelling
function Leadership() {
  const chapters = [
    {
      key: 'journey',
      label: "India's Renewable Journey",
      kpi: '215 GW',
      kpiLabel: 'Installed clean capacity',
      title: 'From 35 GW in 2014 to 215 GW today.',
      body: 'India is the third‑largest renewable market in the world. Within a single decade we have built solar manufacturing at giga‑scale, electrified 18,374 villages, and laid the architecture for a 1,000 GW horizon.',
      accent: '#2FA36B',
      data: [35, 50, 80, 100, 124, 150, 175, 195, 215, 280, 360, 500],
      years: ['14','15','16','17','18','19','20','21','22','23','24','25'],
    },
    {
      key: 'isa',
      label: 'ISA Collaboration',
      kpi: '124',
      kpiLabel: 'Member nations',
      title: 'One Sun. One World. One Grid.',
      body: 'The International Solar Alliance, headquartered in Gurugram, has mobilised USD 2.0 trillion in solar investments commitments across 124 member countries — the largest treaty‑based renewable alliance in history.',
      accent: '#F26722',
      data: [],
      years: [],
    },
    {
      key: 'h2',
      label: 'Green Hydrogen Mission',
      kpi: '5 MMT',
      kpiLabel: 'Annual production target',
      title: 'The molecule that decarbonises the impossible.',
      body: 'India\'s National Green Hydrogen Mission commits ₹19,744 crore to make India a global hub for production, usage, and export of green hydrogen — targeting 5 million metric tonnes annually by 2030.',
      accent: '#35C3D6',
      data: [],
      years: [],
    },
    {
      key: 'invest',
      label: 'Renewable Investment Scale',
      kpi: '$293 B',
      kpiLabel: 'Capital deployed since 2014',
      title: 'A sovereign‑backed pipeline for the energy transition.',
      body: 'From sovereign green bonds to viability‑gap funding, India has architected the largest blended‑finance vehicle in the Global South — with $293 billion deployed and a further $500 billion runway through 2030.',
      accent: '#2E9BE8',
      data: [],
      years: [],
    },
  ];
  const [active, setActive] = React.useState(0);
  const c = chapters[active];

  return (
    <section id="leadership" style={{padding: '120px 0 100px', position:'relative'}}>
      <div className="container">
        <SectionHeader index="02" label="Global Energy Leadership" title={<>Interactive storytelling from <em style={{fontStyle:'normal', color:'var(--green)'}}>the world's largest energy transition</em>.</>}/>

        <div style={{marginTop: 56, display:'grid', gridTemplateColumns:'320px 1fr', gap: 32}} className="lead-grid">
          {/* Chapter rail */}
          <div style={{display:'grid', gap: 8, alignContent:'start'}}>
            {chapters.map((ch, i) => (
              <button key={ch.key} onClick={()=>setActive(i)} style={{
                textAlign:'left', border:'none', cursor:'pointer',
                padding: '18px 18px',
                borderRadius: 16,
                background: active === i ? 'white' : 'transparent',
                boxShadow: active === i ? '0 14px 40px -22px rgba(18,59,122,0.4)' : 'none',
                borderLeft: active === i ? `3px solid ${ch.accent}` : '3px solid transparent',
                transition: 'all .3s ease',
                display:'flex', alignItems:'center', justifyContent:'space-between', gap: 12,
              }}>
                <div>
                  <div className="mono" style={{fontSize: 10, letterSpacing:'0.2em', color: active===i ? ch.accent : 'var(--ink-soft)'}}>0{i+1}</div>
                  <div className="display" style={{fontWeight: 600, fontSize: 16, color:'var(--ink)', marginTop: 4}}>{ch.label}</div>
                </div>
                <div style={{transform: active===i ? 'translateX(0)' : 'translateX(-6px)', opacity: active===i ? 1 : 0.3, transition:'.3s'}}>
                  <Icon.Arrow/>
                </div>
              </button>
            ))}
          </div>

          {/* Story canvas */}
          <div key={c.key} style={{
            position:'relative',
            background:'white',
            borderRadius: 28,
            padding: 40,
            overflow:'hidden',
            border: '1px solid var(--line)',
            minHeight: 520,
            animation: 'fadeUp .5s ease',
          }}>
            <div style={{position:'absolute', top: -120, right: -120, width: 360, height: 360, borderRadius:'50%',
              background: `radial-gradient(circle, ${c.accent}22 0%, ${c.accent}00 70%)`, pointerEvents:'none'}}/>

            <div style={{display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap: 24, flexWrap:'wrap'}}>
              <div style={{maxWidth: 540}}>
                <div className="eyebrow" style={{color: c.accent, marginBottom: 14}}>{c.label}</div>
                <h3 className="h-display" style={{fontSize: 'clamp(28px, 3.4vw, 44px)', margin:0, color:'var(--navy)'}}>{c.title}</h3>
                <p style={{marginTop: 20, fontSize: 16, lineHeight: 1.6, color:'var(--ink-soft)'}}>{c.body}</p>

                <div className="cluster" style={{marginTop: 28, gap: 10}}>
                  <button className="btn btn-dark" style={{padding:'12px 18px', fontSize:13}}>Read brief <Icon.Arrow/></button>
                  <button className="btn btn-line" style={{padding:'12px 18px', fontSize:13}}>Download data</button>
                </div>
              </div>
              <div style={{textAlign:'right'}}>
                <div className="display" style={{fontWeight: 700, fontSize: 'clamp(56px, 7vw, 96px)', color: c.accent, letterSpacing:'-0.04em', lineHeight: 1}}>
                  {c.kpi}
                </div>
                <div className="mono" style={{fontSize: 11, letterSpacing:'0.18em', color:'var(--ink-soft)', marginTop: 6}}>{c.kpiLabel.toUpperCase()}</div>
              </div>
            </div>

            <div style={{marginTop: 50}}>
              {c.key === 'journey' && <CapacityChart data={c.data} years={c.years} accent={c.accent}/>}
              {c.key === 'isa' && <IsaMap accent={c.accent}/>}
              {c.key === 'h2' && <HydrogenViz accent={c.accent}/>}
              {c.key === 'invest' && <InvestmentBars accent={c.accent}/>}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes fadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
        @media (max-width: 980px) { .lead-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

function SectionHeader({ index, label, title, kicker }) {
  return (
    <div>
      <div className="divider-mark" style={{marginBottom: 24}}>
        <span style={{color:'var(--orange)', fontWeight:600}}>{index}</span>
        <span>{label}</span>
      </div>
      {kicker && <div className="eyebrow" style={{marginBottom: 8}}>{kicker}</div>}
      <h2 className="h-display" style={{fontSize: 'clamp(36px, 4.8vw, 64px)', margin: 0, maxWidth: 980, color:'var(--ink)'}}>
        {title}
      </h2>
    </div>
  );
}

function CapacityChart({ data, years, accent }) {
  const max = Math.max(...data);
  return (
    <div>
      <div className="mono" style={{fontSize: 10, letterSpacing:'0.2em', color:'var(--ink-soft)', marginBottom: 14}}>
        INSTALLED RENEWABLE CAPACITY (GW) · PROJECTED → 2025
      </div>
      <svg viewBox="0 0 600 180" style={{width:'100%', height: 'auto'}} preserveAspectRatio="none">
        <defs>
          <linearGradient id="cap-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity="0.5"/>
            <stop offset="100%" stopColor={accent} stopOpacity="0"/>
          </linearGradient>
        </defs>
        {[0,1,2,3].map(i => <line key={i} x1="0" x2="600" y1={i*45} y2={i*45} stroke="rgba(18,59,122,0.08)"/>)}
        <path d={`M 0 ${180 - (data[0]/max)*150} ${data.map((v,i)=>`L ${(i/(data.length-1))*600} ${180 - (v/max)*150}`).join(' ')} L 600 180 L 0 180 Z`} fill="url(#cap-fill)"/>
        <path d={`M 0 ${180 - (data[0]/max)*150} ${data.map((v,i)=>`L ${(i/(data.length-1))*600} ${180 - (v/max)*150}`).join(' ')}`} stroke={accent} strokeWidth="2" fill="none" strokeLinejoin="round"/>
        {data.map((v,i)=> {
          const x = (i/(data.length-1))*600; const y = 180 - (v/max)*150;
          return <g key={i}><circle cx={x} cy={y} r="3" fill="white" stroke={accent} strokeWidth="2"/></g>;
        })}
      </svg>
      <div style={{display:'grid', gridTemplateColumns:`repeat(${years.length}, 1fr)`, marginTop: 8}}>
        {years.map(y => <div key={y} className="mono" style={{fontSize: 10, textAlign:'center', color:'var(--ink-soft)'}}>'{y}</div>)}
      </div>
    </div>
  );
}

function IsaMap({ accent }) {
  // schematic globe with connection arcs
  const points = [
    [120, 80], [200, 60], [280, 90], [350, 70], [420, 95], [490, 75], [540, 110],
    [90, 130], [180, 150], [260, 140], [340, 160], [420, 145], [500, 165],
    [150, 200], [250, 215], [340, 200], [430, 220], [520, 200],
  ];
  return (
    <div style={{position:'relative'}}>
      <div className="mono" style={{fontSize: 10, letterSpacing:'0.2em', color:'var(--ink-soft)', marginBottom: 14}}>
        ISA MEMBERSHIP · 124 NATIONS · OBSERVATIONAL
      </div>
      <svg viewBox="0 0 600 260" style={{width:'100%'}}>
        <defs>
          <radialGradient id="hub" r="50%"><stop offset="0%" stopColor={accent} stopOpacity="0.6"/><stop offset="100%" stopColor={accent} stopOpacity="0"/></radialGradient>
        </defs>
        {/* arcs from Delhi hub */}
        {points.map((p, i) => (
          <path key={i} d={`M 300 130 Q ${(300+p[0])/2} ${Math.min(p[1], 130)-30}, ${p[0]} ${p[1]}`} stroke={accent} strokeOpacity="0.4" strokeWidth="0.8" fill="none" strokeDasharray="2 3"/>
        ))}
        {points.map((p, i) => (
          <circle key={'p'+i} cx={p[0]} cy={p[1]} r="2.4" fill={accent} opacity="0.85"/>
        ))}
        <circle cx="300" cy="130" r="40" fill="url(#hub)"/>
        <circle cx="300" cy="130" r="6" fill={accent}/>
        <circle cx="300" cy="130" r="10" fill="none" stroke={accent} strokeWidth="1.4"/>
        <text x="312" y="128" className="mono" style={{fontSize:10, fill:'var(--navy)', fontWeight:600}}>DELHI · HQ</text>
      </svg>
      <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap: 12, marginTop: 16}}>
        {[['$2.0T', 'Capital committed'], ['1.4 TW', 'Solar pipeline'], ['68', 'Active programmes'], ['9 yrs', 'Since founding']].map(([v, l]) => (
          <div key={l}>
            <div className="display" style={{fontWeight: 700, color:'var(--navy)', fontSize: 22}}>{v}</div>
            <div style={{fontSize: 11, color:'var(--ink-soft)'}}>{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function HydrogenViz({ accent }) {
  return (
    <div>
      <div className="mono" style={{fontSize: 10, letterSpacing:'0.2em', color:'var(--ink-soft)', marginBottom: 14}}>
        GREEN HYDROGEN FLOW · ELECTROLYSIS → DECARBONISED ENDUSE
      </div>
      <div style={{display:'grid', gridTemplateColumns:'repeat(5, 1fr)', gap: 12}}>
        {[
          ['☀', 'Solar/Wind', '125 GW'],
          ['⚡', 'Electrolyser', '60 GW'],
          ['H₂', 'Green H₂', '5 MMT'],
          ['🏭', 'Steel · NH₃ · Refining', '12 sectors'],
          ['🌍', 'Export · Domestic', '$80 B'],
        ].map(([icon, label, val], i) => (
          <div key={i} style={{
            background:'#F7F6F2', border:'1px solid var(--line)',
            borderRadius: 16, padding: 16, position:'relative',
          }}>
            <div style={{fontSize: 22, marginBottom: 8, color: accent}}>{icon}</div>
            <div className="display" style={{fontWeight: 600, fontSize: 13, color:'var(--ink)'}}>{label}</div>
            <div className="mono" style={{fontSize: 11, color: accent, marginTop: 6}}>{val}</div>
            {i < 4 && <div style={{position:'absolute', right: -10, top: '50%', transform:'translateY(-50%)', zIndex: 2, color: accent, fontSize: 14}}>→</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

function InvestmentBars({ accent }) {
  const segments = [
    ['Sovereign green bonds', 38, accent],
    ['Multilateral DFI', 52, '#2FA36B'],
    ['Private equity', 88, '#F26722'],
    ['VGF · Public', 47, '#123B7A'],
    ['Sovereign funds', 68, '#35C3D6'],
  ];
  return (
    <div>
      <div className="mono" style={{fontSize: 10, letterSpacing:'0.2em', color:'var(--ink-soft)', marginBottom: 14}}>
        INVESTMENT MIX · USD BILLIONS · LAST 24 MONTHS
      </div>
      <div style={{display:'grid', gap: 10}}>
        {segments.map(([l, v, color]) => (
          <div key={l}>
            <div style={{display:'flex', justifyContent:'space-between', fontSize: 12, marginBottom: 4}}>
              <span style={{color:'var(--ink)'}}>{l}</span>
              <span className="mono" style={{color:'var(--ink-soft)'}}>${v}B</span>
            </div>
            <div style={{height: 8, background:'rgba(18,59,122,0.07)', borderRadius: 8, overflow:'hidden'}}>
              <div style={{width: `${v}%`, height: '100%', background: color, borderRadius: 8, transition:'width 1s ease'}}/>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { Leadership, SectionHeader });
