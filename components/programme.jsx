// Section 5: Programme Experience — filterable agenda
function Programme() {
  const tracks = [
    { id: 'all', label: 'All tracks', color: '#123B7A' },
    { id: 'plenary', label: 'Plenary', color: '#F26722' },
    { id: 'session', label: 'Sessions', color: '#2FA36B' },
    { id: 'workshop', label: 'Workshops', color: '#35C3D6' },
    { id: 'network', label: 'Networking', color: '#2E9BE8' },
    { id: 'b2b', label: 'B2B Meetings', color: '#F58A4E' },
    { id: 'startup', label: 'Startup', color: '#9C6CFF' },
  ];

  const days = [
    { id: 'd1', label: 'Day 1', date: 'Wed · 14 Oct' },
    { id: 'd2', label: 'Day 2', date: 'Thu · 15 Oct' },
    { id: 'd3', label: 'Day 3', date: 'Fri · 16 Oct' },
    { id: 'd4', label: 'Day 4', date: 'Sat · 17 Oct' },
  ];

  const sessions = {
    d1: [
      { time: '09:00', dur: '90m', type:'plenary', title:'Opening Plenary: Bharat Powers the Renewable World', speakers:['PM, India', 'Director‑General ISA', 'IEA'], hall:'Plenary Hall A', tag:'Live' },
      { time: '11:30', dur: '75m', type:'session', title:'Sovereign Capital & the Energy Transition', speakers:['NIIF', 'Mubadala', 'Brookfield'], hall:'Hall C · Sapphire', tag:'Featured' },
      { time: '13:30', dur: '60m', type:'b2b', title:'Curated 1:1 Investor Bilaterals', speakers:['52 confirmed pairings'], hall:'Bilateral Wing · Level 2' },
      { time: '14:30', dur: '90m', type:'workshop', title:'Electrolyser Scaling — Technical Deep Dive', speakers:['Reliance', 'Siemens Energy', 'NTPC'], hall:'Workshop Lab 3' },
      { time: '16:30', dur: '75m', type:'startup', title:'Pitch Arena · Series A Climate Tech', speakers:['12 startups · 6 LPs'], hall:'Innovation Floor' },
      { time: '19:00', dur: '180m', type:'network', title:'Gala Reception · The Bharat Garden', speakers:['By invitation'], hall:'Mandapam Gardens' },
    ],
    d2: [
      { time: '09:30', dur: '60m', type:'plenary', title:'ISA 8th Assembly · Opening', speakers:['124 members convening'], hall:'Plenary Hall A', tag:'Treaty' },
      { time: '10:45', dur: '75m', type:'session', title:'One Sun · One World · One Grid', speakers:['ISA', 'World Bank', 'Australia'], hall:'Hall B · Emerald' },
      { time: '12:00', dur: '90m', type:'workshop', title:'Storage Economics 101 → 2030', speakers:['Tata Power', 'Fluence', 'NREL'], hall:'Workshop Lab 1' },
      { time: '14:30', dur: '60m', type:'b2b', title:'Bilateral Country Roundtables', speakers:['G20 working group'], hall:'Bilateral Wing · Level 3' },
      { time: '15:30', dur: '75m', type:'session', title:'Green Hydrogen: Demand‑side Architecture', speakers:['Refining · Steel · Fertilizer'], hall:'Hall C · Sapphire' },
    ],
    d3: [
      { time: '09:00', dur: '75m', type:'session', title:'Climate Finance Beyond 2025', speakers:['UNFCCC', 'GCF', 'IFC'], hall:'Plenary Hall A' },
      { time: '11:00', dur: '60m', type:'workshop', title:'Smart Grid Interoperability Standards', speakers:['POWERGRID', 'Hitachi Energy'], hall:'Workshop Lab 2' },
      { time: '13:00', dur: '120m', type:'startup', title:'Innovation Floor · Open House', speakers:['200 founders'], hall:'Innovation Floor' },
      { time: '15:30', dur: '90m', type:'plenary', title:'Closing Plenary: 2030 Roadmap', speakers:['Multi‑stakeholder'], hall:'Plenary Hall A' },
    ],
    d4: [
      { time: '10:00', dur: '180m', type:'network', title:'Site Visits · Bhadla Solar Park', speakers:['Pre‑registered only'], hall:'Departure · Gate 5' },
      { time: '14:00', dur: '120m', type:'workshop', title:'Policy Clinic for Member States', speakers:['ISA Secretariat'], hall:'Workshop Lab 4' },
    ],
  };

  const [day, setDay] = React.useState('d1');
  const [filter, setFilter] = React.useState('all');
  const [q, setQ] = React.useState('');

  const list = sessions[day].filter(s =>
    (filter === 'all' || s.type === filter) &&
    (q === '' || s.title.toLowerCase().includes(q.toLowerCase()) || s.speakers.join(' ').toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <section id="programme" style={{padding: '120px 0 100px', position:'relative'}}>
      <div className="container">
        <SectionHeader index="05" label="Programme Experience" title={<>A four‑day arc across plenaries, workshops, bilaterals, and innovation.</>}/>

        <div style={{marginTop: 48, display:'grid', gridTemplateColumns:'320px 1fr', gap: 24}} className="prog-grid">
          {/* Sidebar */}
          <div style={{display:'flex', flexDirection:'column', gap: 18}}>
            <div className="glass" style={{borderRadius: 18, padding: 6}}>
              <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap: 4}}>
                {days.map(d => (
                  <button key={d.id} onClick={()=>setDay(d.id)} style={{
                    padding:'12px 8px', borderRadius: 14, border:'none',
                    background: day === d.id ? 'var(--navy)' : 'transparent',
                    color: day === d.id ? 'white' : 'var(--ink)',
                    cursor:'pointer', transition:'.2s', fontFamily:'Sora', fontWeight:600, fontSize: 12,
                  }}>
                    <div>{d.label}</div>
                    <div className="mono" style={{fontSize: 9, opacity: 0.6, marginTop: 2, fontWeight:400}}>{d.date.split(' · ')[1]}</div>
                  </button>
                ))}
              </div>
            </div>

            <div style={{
              background:'white', borderRadius: 18, padding: 18,
              border:'1px solid var(--line)',
            }}>
              <div className="eyebrow" style={{marginBottom: 14}}>Filter by track</div>
              <div style={{display:'grid', gap: 6}}>
                {tracks.map(t => (
                  <button key={t.id} onClick={()=>setFilter(t.id)} style={{
                    display:'flex', alignItems:'center', gap: 10, padding:'10px 12px',
                    border:'none', cursor:'pointer', borderRadius: 10,
                    background: filter === t.id ? 'rgba(18,59,122,0.06)' : 'transparent',
                    color:'var(--ink)', fontSize: 13, fontWeight: filter === t.id ? 600 : 500, textAlign:'left',
                  }}>
                    <span style={{width: 8, height: 8, borderRadius:'50%', background: t.color}}/>
                    <span style={{flex: 1}}>{t.label}</span>
                    <span className="mono" style={{fontSize: 11, color:'var(--ink-soft)'}}>
                      {t.id === 'all' ? sessions[day].length : sessions[day].filter(s=>s.type===t.id).length}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div style={{
              padding: 18, borderRadius: 18,
              background:'linear-gradient(135deg, #123B7A 0%, #0A2552 100%)',
              color:'white',
            }}>
              <div className="eyebrow" style={{color:'#9FB6D7', marginBottom: 12}}>YOUR SCHEDULE</div>
              <div className="display" style={{fontWeight: 600, fontSize: 16}}>4 sessions saved</div>
              <div style={{marginTop: 4, fontSize: 12, color:'rgba(255,255,255,0.65)'}}>Sync to calendar · iCal · Google</div>
              <button className="btn btn-primary" style={{marginTop: 14, padding:'10px 14px', fontSize: 12}}>Open my agenda <Icon.Arrow/></button>
            </div>
          </div>

          {/* Sessions list */}
          <div>
            <div style={{display:'flex', alignItems:'center', gap: 12, marginBottom: 18, flexWrap:'wrap'}}>
              <div style={{
                flex: 1, minWidth: 220,
                display:'flex', alignItems:'center', gap: 10,
                padding:'12px 16px', background:'white',
                border:'1px solid var(--line)', borderRadius: 999,
              }}>
                <Icon.Search style={{color:'var(--ink-soft)'}}/>
                <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search sessions, speakers, topics…"
                  style={{flex: 1, border:'none', outline:'none', fontSize: 14, fontFamily:'Inter', background:'transparent', color:'var(--ink)'}}/>
              </div>
              <div className="chip">
                <span className="dot live"/> {list.length} sessions
              </div>
              <button className="btn btn-line" style={{padding:'12px 16px', fontSize: 13}}><Icon.Plus/> Build agenda</button>
            </div>

            <div style={{display:'grid', gap: 10}}>
              {list.map((s, i) => <SessionRow key={s.title} session={s} track={tracks.find(t=>t.id===s.type)} index={i}/>)}
              {list.length === 0 && (
                <div style={{padding: 40, textAlign:'center', background:'white', border:'1px dashed var(--line)', borderRadius: 18, color:'var(--ink-soft)'}}>
                  No sessions match that filter on {days.find(d=>d.id===day).date}.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 980px) { .prog-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

function SessionRow({ session, track, index }) {
  const [saved, setSaved] = React.useState(index === 1 || index === 3);
  const [hover, setHover] = React.useState(false);
  return (
    <div onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)} style={{
      background:'white',
      border: '1px solid var(--line)',
      borderLeft: `3px solid ${track.color}`,
      borderRadius: 16,
      padding: '18px 20px',
      display:'grid', gridTemplateColumns:'90px 1fr auto', gap: 18, alignItems:'center',
      transition: 'box-shadow .2s ease, transform .2s ease',
      boxShadow: hover ? '0 14px 30px -22px rgba(18,59,122,0.30)' : 'none',
    }}>
      <div>
        <div className="display" style={{fontWeight: 700, fontSize: 22, color:'var(--ink)', letterSpacing:'-0.02em'}}>{session.time}</div>
        <div className="mono" style={{fontSize: 11, color:'var(--ink-soft)', marginTop: 2}}>{session.dur}</div>
      </div>
      <div>
        <div style={{display:'flex', alignItems:'center', gap: 8, marginBottom: 6}}>
          <span style={{
            display:'inline-block', padding:'3px 10px', borderRadius: 999,
            background: `${track.color}18`, color: track.color,
            fontSize: 11, fontFamily:'JetBrains Mono', letterSpacing:'0.1em',
          }}>{track.label.toUpperCase()}</span>
          {session.tag && (
            <span style={{
              display:'inline-block', padding:'3px 10px', borderRadius: 999,
              background:'#F26722', color:'white',
              fontSize: 11, fontFamily:'JetBrains Mono', letterSpacing:'0.1em',
            }}>{session.tag.toUpperCase()}</span>
          )}
        </div>
        <div className="display" style={{fontWeight: 600, fontSize: 17, color:'var(--ink)', lineHeight: 1.3}}>{session.title}</div>
        <div style={{marginTop: 8, display:'flex', alignItems:'center', gap: 14, fontSize: 12, color:'var(--ink-soft)', flexWrap:'wrap'}}>
          <span style={{display:'inline-flex', alignItems:'center', gap: 4}}><Icon.Pin/> {session.hall}</span>
          <span style={{display:'inline-flex', alignItems:'center', gap: 4}}><Icon.Users/> {session.speakers.join(' · ')}</span>
        </div>
      </div>
      <div style={{display:'flex', gap: 8, alignItems:'center'}}>
        <button onClick={()=>setSaved(s=>!s)} aria-label="Save" style={{
          width: 40, height: 40, borderRadius: '50%',
          border:`1px solid ${saved ? track.color : 'var(--line-strong)'}`,
          background: saved ? track.color : 'white',
          color: saved ? 'white' : 'var(--ink)',
          cursor:'pointer', display:'inline-flex', alignItems:'center', justifyContent:'center',
          transition:'.2s',
        }}>
          {saved ? <Icon.Check/> : <Icon.Plus/>}
        </button>
        <button className="btn btn-line" style={{padding:'10px 14px', fontSize: 12}}>Detail <Icon.Arrow/></button>
      </div>
    </div>
  );
}

Object.assign(window, { Programme });
