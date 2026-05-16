// Section 8: Interactive Venue Map — Bharat Mandapam inspired
function VenueMap() {
  const zones = [
    { id: 'hallA', label: 'Hall A · Plenary', kind: 'plenary', x: 280, y: 220, w: 220, h: 130, color: '#F26722' },
    { id: 'hallB', label: 'Hall B · ISA', kind: 'plenary', x: 520, y: 220, w: 180, h: 130, color: '#2FA36B' },
    { id: 'hallC', label: 'Hall C · Hydrogen', kind: 'pavilion', x: 720, y: 220, w: 200, h: 130, color: '#35C3D6' },
    { id: 'hallD', label: 'Hall D · Grid', kind: 'pavilion', x: 280, y: 370, w: 170, h: 110, color: '#2E9BE8' },
    { id: 'hallE', label: 'Hall E · Mobility', kind: 'pavilion', x: 470, y: 370, w: 210, h: 110, color: '#123B7A' },
    { id: 'hallF', label: 'Hall F · Climate', kind: 'pavilion', x: 700, y: 370, w: 220, h: 110, color: '#9C6CFF' },
    { id: 'inno', label: 'Innovation Floor', kind: 'startup', x: 940, y: 220, w: 180, h: 260, color: '#F58A4E' },
    { id: 'dine', label: 'Dining · Atrium', kind: 'dining', x: 280, y: 500, w: 380, h: 70, color: '#9FB6D7' },
    { id: 'meet', label: 'Bilateral Wing', kind: 'meeting', x: 680, y: 500, w: 240, h: 70, color: '#7D5BCC' },
    { id: 'parking', label: 'Parking · Level B1', kind: 'parking', x: 940, y: 500, w: 180, h: 70, color: '#6B7585' },
  ];

  const [active, setActive] = React.useState('hallA');
  const a = zones.find(z => z.id === active);

  return (
    <section id="venue" style={{padding:'120px 0 100px', background:'linear-gradient(180deg, #F7F6F2 0%, #EFF2F7 100%)', overflow:'hidden'}}>
      <div className="container">
        <SectionHeader index="08" label="Interactive Venue Map" title={<>Bharat Mandapam · 123 acres · architected for diplomacy.</>}/>

        <div style={{marginTop: 48, display:'grid', gridTemplateColumns:'1fr 360px', gap: 24}} className="venue-grid">
          <div style={{
            position:'relative',
            background:'white',
            border:'1px solid var(--line)',
            borderRadius: 24,
            padding: 24,
            overflow:'hidden',
          }}>
            {/* legend */}
            <div style={{
              position:'absolute', top: 20, left: 24, zIndex: 3,
              display:'flex', gap: 8, flexWrap:'wrap',
            }}>
              {[
                ['Plenary', '#F26722'],
                ['Pavilion', '#2FA36B'],
                ['Dining', '#9FB6D7'],
                ['Bilateral', '#7D5BCC'],
                ['Parking', '#6B7585'],
              ].map(([l, c]) => (
                <div key={l} className="chip" style={{fontSize: 10, padding:'4px 10px'}}>
                  <span style={{width: 8, height: 8, borderRadius:'50%', background: c}}/> {l}
                </div>
              ))}
            </div>

            <div style={{
              position:'absolute', bottom: 18, right: 24, zIndex: 3,
              background:'white', border:'1px solid var(--line)', borderRadius: 12,
              padding:'6px 12px',
            }}>
              <div className="mono" style={{fontSize: 10, color:'var(--ink-soft)', letterSpacing:'0.15em'}}>N ↑ · BHARAT MANDAPAM, NEW DELHI</div>
            </div>

            <svg viewBox="0 0 1200 620" style={{width:'100%', height:'auto', display:'block', marginTop: 36}}>
              <defs>
                <pattern id="mandapam-grid" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path d="M24 0H0V24" fill="none" stroke="rgba(18,59,122,0.07)"/>
                </pattern>
                <pattern id="garden" x="0" y="0" width="14" height="14" patternUnits="userSpaceOnUse">
                  <circle cx="3" cy="3" r="2" fill="#2FA36B" opacity="0.15"/>
                </pattern>
              </defs>

              {/* base plate */}
              <rect width="1200" height="620" fill="url(#mandapam-grid)"/>

              {/* gardens */}
              <rect x="60" y="60" width="180" height="500" rx="12" fill="url(#garden)" stroke="rgba(47,163,107,0.30)"/>
              <text x="150" y="320" textAnchor="middle" className="mono" style={{fontSize: 11, fill:'#2FA36B', letterSpacing:'0.15em'}}>BHARAT</text>
              <text x="150" y="340" textAnchor="middle" className="mono" style={{fontSize: 11, fill:'#2FA36B', letterSpacing:'0.15em'}}>GARDENS</text>

              {/* convention frame */}
              <rect x="260" y="60" width="880" height="540" rx="20" fill="none" stroke="rgba(18,59,122,0.30)" strokeWidth="2"/>

              {/* roof skylight — inspired by the central drum */}
              <g transform="translate(700, 130)">
                <circle r="60" fill="none" stroke="rgba(18,59,122,0.4)" strokeDasharray="3 4"/>
                <circle r="40" fill="rgba(53,195,214,0.10)" stroke="rgba(53,195,214,0.5)"/>
                <text textAnchor="middle" y="4" className="mono" style={{fontSize: 9, fill:'var(--navy)', letterSpacing:'0.1em'}}>CENTRAL DRUM</text>
              </g>

              {/* entrance arcs */}
              <text x="700" y="595" textAnchor="middle" className="mono" style={{fontSize: 10, fill:'var(--ink-soft)', letterSpacing:'0.15em'}}>↓ MAIN ENTRANCE</text>

              {/* connecting routes between halls */}
              <path d="M 390 285 L 610 285 L 820 285" stroke="rgba(18,59,122,0.20)" strokeWidth="2" fill="none" strokeDasharray="3 5"/>
              <path d="M 390 425 L 565 425 L 805 425" stroke="rgba(18,59,122,0.20)" strokeWidth="2" fill="none" strokeDasharray="3 5"/>
              <path d="M 700 350 L 700 370" stroke="rgba(18,59,122,0.20)" strokeWidth="2" fill="none"/>

              {zones.map(z => {
                const isActive = active === z.id;
                return (
                  <g key={z.id} style={{cursor:'pointer'}} onClick={()=>setActive(z.id)}>
                    <rect x={z.x} y={z.y} width={z.w} height={z.h} rx="10"
                      fill={isActive ? z.color : `${z.color}26`}
                      stroke={z.color} strokeWidth={isActive ? 2 : 1}
                      style={{transition:'.25s'}}/>
                    {isActive && (
                      <rect x={z.x-4} y={z.y-4} width={z.w+8} height={z.h+8} rx="14"
                        fill="none" stroke={z.color} strokeWidth="1" strokeDasharray="3 4" opacity="0.7"/>
                    )}
                    <text x={z.x + z.w/2} y={z.y + z.h/2 - 2} textAnchor="middle"
                      style={{
                        fontFamily:'Sora', fontWeight: 600, fontSize: 13,
                        fill: isActive ? 'white' : 'var(--navy)',
                      }}>{z.label.split(' · ')[0]}</text>
                    <text x={z.x + z.w/2} y={z.y + z.h/2 + 14} textAnchor="middle"
                      style={{
                        fontFamily:'JetBrains Mono', fontSize: 9, letterSpacing:'0.1em',
                        fill: isActive ? 'rgba(255,255,255,0.85)' : 'var(--ink-soft)',
                      }}>{z.label.split(' · ')[1] || ''}</text>
                  </g>
                );
              })}

              {/* you are here */}
              <g transform="translate(700, 580)">
                <circle r="10" fill="rgba(242,103,34,0.20)"/>
                <circle r="5" fill="#F26722"/>
                <circle r="5" fill="#F26722" opacity="0.5">
                  <animate attributeName="r" values="5;14;5" dur="2.4s" repeatCount="indefinite"/>
                  <animate attributeName="opacity" values="0.5;0;0.5" dur="2.4s" repeatCount="indefinite"/>
                </circle>
              </g>
            </svg>
          </div>

          {/* Zone detail */}
          <div style={{display:'flex', flexDirection:'column', gap: 14}}>
            <div style={{
              background:'white', border:'1px solid var(--line)', borderRadius: 22, padding: 24,
              borderTop: `4px solid ${a.color}`,
            }}>
              <div className="eyebrow" style={{color: a.color, marginBottom: 10}}>{a.kind.toUpperCase()}</div>
              <div className="display" style={{fontWeight: 700, fontSize: 24, color:'var(--navy)', letterSpacing:'-0.02em'}}>{a.label}</div>
              <p style={{fontSize: 13, color:'var(--ink-soft)', marginTop: 10, lineHeight: 1.5}}>
                {zoneDescriptions[a.kind] || 'Multi‑purpose space allocated for the summit programme.'}
              </p>
              <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap: 10, marginTop: 16}}>
                <div style={{padding: 12, background:'#F7F6F2', borderRadius: 10}}>
                  <div className="mono" style={{fontSize: 9, letterSpacing:'0.2em', color:'var(--ink-soft)'}}>CAPACITY</div>
                  <div className="display" style={{fontWeight: 700, fontSize: 20, color: a.color}}>{zoneCapacity(a.kind)}</div>
                </div>
                <div style={{padding: 12, background:'#F7F6F2', borderRadius: 10}}>
                  <div className="mono" style={{fontSize: 9, letterSpacing:'0.2em', color:'var(--ink-soft)'}}>ACCESS</div>
                  <div className="display" style={{fontWeight: 700, fontSize: 14, marginTop: 2, color:'var(--ink)'}}>{zoneAccess(a.kind)}</div>
                </div>
              </div>
              <button className="btn btn-dark" style={{marginTop: 18, padding:'12px 16px', fontSize: 12, width:'100%', justifyContent:'center'}}>
                Navigate · Indoor wayfinding <Icon.Arrow/>
              </button>
            </div>

            <div style={{padding: 18, borderRadius: 18, background:'white', border:'1px solid var(--line)'}}>
              <div className="eyebrow" style={{marginBottom: 12}}>Quick access</div>
              <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap: 8}}>
                {[
                  ['Floor plan PDF', '↓'],
                  ['Accessibility', '♿'],
                  ['Shuttle schedule', '🚐'],
                  ['Lost & found', '🔍'],
                ].map(([l, ic]) => (
                  <button key={l} style={{
                    padding: 12, border:'1px solid var(--line)', background:'#F7F6F2',
                    borderRadius: 10, cursor:'pointer', fontSize: 12, textAlign:'left',
                    color:'var(--ink)',
                  }}>
                    <div style={{fontSize: 16, marginBottom: 4}}>{ic}</div>
                    {l}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1050px) { .venue-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

const zoneDescriptions = {
  plenary: '6,000‑seat hemispherical hall with simultaneous 32‑language interpretation, broadcast‑grade lighting, and parliamentary‑style tiered seating.',
  pavilion: 'Curated exhibition zone with anchor exhibitor booths, demo theatres, and networking lounges along the central spine.',
  dining: 'Open‑plan culinary atrium with eight regional kitchens and live‑music programming each evening.',
  meeting: '64 acoustically isolated bilateral suites for closed‑door investor and ministerial conversations.',
  startup: 'High‑velocity floor with pitch arena, demo stations, and dedicated investor matchmaking lanes.',
  parking: 'Underground secure level with diplomatic protocol bays, EV fast‑charging, and direct lift access.',
};
const zoneCapacity = (k) => ({
  plenary: '6,000',
  pavilion: '4,200',
  dining: '1,800',
  meeting: '128 seats',
  startup: '2,400',
  parking: '1,200 cars',
})[k] || '—';
const zoneAccess = (k) => ({
  plenary: 'All passes',
  pavilion: 'All passes',
  dining: 'All passes',
  meeting: 'Bilateral pass',
  startup: 'All passes',
  parking: 'Diplomatic',
})[k] || 'All passes';

Object.assign(window, { VenueMap });
