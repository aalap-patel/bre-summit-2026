// Section 3: Event Ecosystem — six pillars
function Ecosystem() {
  const cards = [
    {
      tag: 'Flagship',
      title: 'BRE Summit',
      subtitle: 'Ministerial plenary',
      blurb: 'Heads of state, energy ministers and sovereign wealth representatives convene the macro architecture for 2030.',
      stat: '120+ Ministerial speakers',
      color: '#123B7A',
      icon: <Icon.Bolt/>,
    },
    {
      tag: 'Exhibition',
      title: 'BRE Expo',
      subtitle: '500+ exhibitors · 8 pavilions',
      blurb: '85,000 sq m of solar, hydrogen, storage, smart‑grid, mobility and climate‑tech showcases — across Bharat Mandapam.',
      stat: '85,000 sq m floor',
      color: '#F26722',
      icon: <Icon.Grid/>,
    },
    {
      tag: 'Treaty body',
      title: 'ISA Assembly',
      subtitle: '8th General Assembly',
      blurb: 'The International Solar Alliance convenes its 124 member nations for a binding round on the One Sun One World One Grid framework.',
      stat: '124 member nations',
      color: '#2FA36B',
      icon: <Icon.Sun/>,
    },
    {
      tag: 'Conference',
      title: 'Green Hydrogen Conference',
      subtitle: 'Technical & policy track',
      blurb: '3 days of electrolyser scaling, hard‑to‑abate decarbonisation, and the architecture of an export economy.',
      stat: '5 MMT roadmap',
      color: '#35C3D6',
      icon: <Icon.H2/>,
    },
    {
      tag: 'Investment',
      title: 'Investor Roundtables',
      subtitle: 'Closed‑door · LP / Sovereign',
      blurb: 'Curated bilateral matchmaking between sovereign funds, DFIs, family offices and project developers.',
      stat: '$32 LCr interest',
      color: '#2E9BE8',
      icon: <Icon.Users/>,
    },
    {
      tag: 'Innovation',
      title: 'Innovation Zone',
      subtitle: '200+ founders · Pitch arena',
      blurb: 'A high‑velocity floor where the next generation of climate founders presents to a panel of global LPs.',
      stat: '200 startups',
      color: '#F26722',
      icon: <Icon.Leaf/>,
    },
  ];
  return (
    <section id="ecosystem" style={{
      padding:'120px 0 100px',
      background:'linear-gradient(180deg, #F7F6F2 0%, #EFF2F7 100%)',
      position:'relative', overflow:'hidden',
    }}>
      <div style={{position:'absolute', inset: 0, opacity: 0.5}}>
        <svg width="100%" height="100%" preserveAspectRatio="none">
          <defs>
            <pattern id="dotgrid" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="rgba(18,59,122,0.10)"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dotgrid)"/>
        </svg>
      </div>

      <div className="container" style={{position:'relative'}}>
        <SectionHeader index="03" label="Event Ecosystem" title={<>Six convenings under one Mandapam. One transition.</>}/>

        <div style={{marginTop: 56, display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: 18}} className="eco-grid">
          {cards.map((c, i) => <EcoCard key={i} {...c} index={i+1}/>)}
        </div>
      </div>

      <style>{`
        @media (max-width: 980px) { .eco-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 640px) { .eco-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

function EcoCard({ tag, title, subtitle, blurb, stat, color, icon, index }) {
  const [hover, setHover] = React.useState(false);
  return (
    <div onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}
      style={{
        background: 'white',
        borderRadius: 24,
        padding: 26,
        position:'relative',
        overflow:'hidden',
        border:'1px solid var(--line)',
        transition:'transform .35s ease, box-shadow .35s ease',
        transform: hover ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: hover ? `0 30px 60px -30px ${color}55` : '0 1px 2px rgba(18,59,122,0.05)',
        cursor:'pointer',
      }}>
      <div style={{
        position:'absolute', top: -60, right: -60, width: 200, height: 200, borderRadius:'50%',
        background: `radial-gradient(circle, ${color}22 0%, ${color}00 70%)`,
        transform: hover ? 'scale(1.2)' : 'scale(1)', transition:'transform .5s ease',
      }}/>
      <div style={{display:'flex', alignItems:'flex-start', justifyContent:'space-between', position:'relative'}}>
        <div className="mono" style={{fontSize: 10, letterSpacing:'0.2em', color}}>0{index} · {tag.toUpperCase()}</div>
        <div style={{color, opacity: 0.85}}>{icon}</div>
      </div>
      <div style={{marginTop: 26, position:'relative'}}>
        <h3 className="h-display" style={{fontSize: 28, margin: 0, color:'var(--ink)'}}>{title}</h3>
        <div className="display" style={{marginTop: 4, fontSize: 13, color:'var(--ink-soft)', fontWeight: 500}}>{subtitle}</div>
      </div>
      <p style={{marginTop: 18, fontSize: 14, lineHeight: 1.55, color:'var(--ink-soft)', position:'relative'}}>{blurb}</p>
      <div style={{
        marginTop: 22, paddingTop: 18,
        borderTop: '1px dashed var(--line)',
        display:'flex', alignItems:'center', justifyContent:'space-between',
        position:'relative',
      }}>
        <div className="display" style={{fontWeight: 600, fontSize: 13, color}}>{stat}</div>
        <div style={{
          width: 36, height: 36, borderRadius:'50%',
          background: color, color:'white',
          display:'flex', alignItems:'center', justifyContent:'center',
          transition:'transform .3s ease',
          transform: hover ? 'translateX(2px) rotate(-25deg)' : 'rotate(-45deg)',
        }}>
          <Icon.Arrow/>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { Ecosystem });
