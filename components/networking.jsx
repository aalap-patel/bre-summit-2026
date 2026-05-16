// Section 7: Networking Platform — dashboard-style
function Networking() {
  const requests = [
    { name: 'Aïcha Diallo', role: 'Director · Africa Energy Bank', country: '🇸🇳 SN', mutual: 14, status: 'pending', avatar: '#F26722' },
    { name: 'Hiroshi Tanaka', role: 'Managing Partner · JBIC Green', country: '🇯🇵 JP', mutual: 22, status: 'accepted', avatar: '#2E9BE8' },
    { name: 'Linda Møller', role: 'CEO · Nordic Wind Capital', country: '🇩🇰 DK', mutual: 9, status: 'pending', avatar: '#2FA36B' },
    { name: 'Ahmed Al‑Mansoori', role: 'Head of Energy · Mubadala', country: '🇦🇪 AE', mutual: 31, status: 'pending', avatar: '#35C3D6' },
  ];
  const matches = [
    { name: 'Helios Equity Partners', type: 'PE · $4.2B AUM', fit: 92, focus: 'Utility‑scale solar · India' },
    { name: 'Nordic Green Bank', type: 'DFI · Sovereign LP', fit: 88, focus: 'Hydrogen · Storage' },
    { name: 'Bharat Climate Fund I', type: 'VC · Climate Tech', fit: 84, focus: 'Series A · Climate AI' },
    { name: 'Goldwind Industries', type: 'Strategic · Turbines', fit: 79, focus: 'Offshore wind · East coast' },
  ];

  return (
    <section id="network" style={{padding:'120px 0 100px', background:'var(--bg)'}}>
      <div className="container">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', gap: 24, flexWrap:'wrap'}}>
          <SectionHeader index="07" label="Networking Platform" title={<>A delegate dashboard built for high‑stakes diplomacy.</>}/>
          <div className="chip"><span className="dot live"/> 7,318 delegates currently online</div>
        </div>

        <div className="glass" style={{
          marginTop: 48,
          borderRadius: 28, padding: 0, overflow:'hidden',
        }}>
          {/* dashboard chrome */}
          <div style={{
            display:'flex', alignItems:'center', justifyContent:'space-between',
            padding:'14px 22px',
            borderBottom:'1px solid var(--line)',
            background:'rgba(255,255,255,0.7)',
          }}>
            <div className="cluster">
              <div style={{display:'flex', gap: 6}}>
                <span style={{width: 11, height: 11, borderRadius:'50%', background:'#E5484D'}}/>
                <span style={{width: 11, height: 11, borderRadius:'50%', background:'#F5A623'}}/>
                <span style={{width: 11, height: 11, borderRadius:'50%', background:'#2FA36B'}}/>
              </div>
              <div className="mono" style={{fontSize: 11, color:'var(--ink-soft)', letterSpacing:'0.1em'}}>delegate.bre2026.in / dashboard</div>
            </div>
            <div className="cluster">
              <div className="chip" style={{fontSize: 11}}><Icon.Users/> 3 new requests</div>
              <div style={{
                width: 28, height: 28, borderRadius:'50%',
                background:'linear-gradient(135deg, #F26722, #F58A4E)',
                color:'white', display:'flex', alignItems:'center', justifyContent:'center',
                fontWeight: 600, fontSize: 12, fontFamily:'Sora',
              }}>RN</div>
            </div>
          </div>

          <div style={{display:'grid', gridTemplateColumns:'240px 1fr 320px', minHeight: 540}} className="net-grid">
            {/* Left rail */}
            <div style={{
              padding: '24px 18px',
              borderRight:'1px solid var(--line)',
              background:'rgba(255,255,255,0.4)',
            }}>
              <div className="eyebrow" style={{marginBottom: 14}}>WORKSPACE</div>
              <div style={{display:'grid', gap: 4}}>
                {[
                  {l:'Overview', i: <Icon.Grid/>, active: true, count: null},
                  {l:'Meeting requests', i: <Icon.Users/>, count: 14},
                  {l:'Investor match', i: <Icon.Bolt/>, count: 28},
                  {l:'Saved profiles', i: <Icon.Pin/>, count: 51},
                  {l:'Bilateral rooms', i: <Icon.Calendar/>, count: 6},
                  {l:'AI co‑pilot', i: <Icon.Leaf/>, count: null, badge:'New'},
                ].map(it => (
                  <div key={it.l} style={{
                    display:'flex', alignItems:'center', gap: 10, padding:'10px 12px',
                    borderRadius: 10,
                    background: it.active ? 'var(--navy)' : 'transparent',
                    color: it.active ? 'white' : 'var(--ink)',
                    fontSize: 13, fontWeight: it.active ? 600 : 500,
                    cursor:'pointer',
                  }}>
                    {it.i}
                    <span style={{flex: 1}}>{it.l}</span>
                    {it.count !== null && <span className="mono" style={{fontSize: 11, opacity: 0.7}}>{it.count}</span>}
                    {it.badge && <span style={{
                      padding:'2px 6px', borderRadius: 6, fontSize: 9, fontFamily:'JetBrains Mono',
                      background: '#F26722', color:'white',
                    }}>{it.badge}</span>}
                  </div>
                ))}
              </div>

              <div style={{marginTop: 28, padding: 14, borderRadius: 12, background:'linear-gradient(135deg, #2FA36B22, #35C3D622)', border:'1px solid rgba(47,163,107,0.20)'}}>
                <div className="display" style={{fontWeight:600, fontSize: 13, color:'var(--navy)'}}>Profile score</div>
                <div style={{display:'flex', alignItems:'baseline', gap: 4, marginTop: 4}}>
                  <span className="display" style={{fontWeight: 700, fontSize: 28, color:'var(--green)'}}>87</span>
                  <span className="mono" style={{fontSize: 11, color:'var(--ink-soft)'}}>/100</span>
                </div>
                <div style={{height: 6, background:'rgba(18,59,122,0.10)', borderRadius: 6, marginTop: 8, overflow:'hidden'}}>
                  <div style={{width:'87%', height:'100%', background:'linear-gradient(90deg, #2FA36B, #35C3D6)'}}/>
                </div>
              </div>
            </div>

            {/* Main column */}
            <div style={{padding: 28}}>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom: 24}}>
                <div>
                  <div className="display" style={{fontWeight: 700, fontSize: 24, color:'var(--ink)', letterSpacing:'-0.02em'}}>Good morning, Riya</div>
                  <div style={{fontSize: 13, color:'var(--ink-soft)', marginTop: 2}}>You have 3 meeting requests and 28 AI‑matched investors.</div>
                </div>
                <button className="btn btn-dark" style={{padding:'10px 14px', fontSize: 12}}>Book bilateral <Icon.Arrow/></button>
              </div>

              <div className="eyebrow" style={{marginBottom: 12}}>Meeting requests · This week</div>
              <div style={{display:'grid', gap: 8}}>
                {requests.map(r => (
                  <div key={r.name} style={{
                    background:'white', border:'1px solid var(--line)', borderRadius: 14,
                    padding:'14px 18px',
                    display:'flex', alignItems:'center', gap: 14,
                  }}>
                    <div style={{
                      width: 40, height: 40, borderRadius:'50%',
                      background: r.avatar, color:'white',
                      display:'flex', alignItems:'center', justifyContent:'center',
                      fontWeight: 600, fontFamily:'Sora', fontSize: 13,
                      flexShrink: 0,
                    }}>{r.name.split(' ').map(p=>p[0]).join('')}</div>
                    <div style={{flex: 1, minWidth: 0}}>
                      <div className="display" style={{fontWeight: 600, fontSize: 14, color:'var(--ink)'}}>{r.name} <span style={{marginLeft: 6, fontSize: 11, color:'var(--ink-soft)', fontWeight:400}}>{r.country}</span></div>
                      <div style={{fontSize: 12, color:'var(--ink-soft)', marginTop: 2}}>{r.role} · {r.mutual} mutual</div>
                    </div>
                    {r.status === 'pending' ? (
                      <div style={{display:'flex', gap: 6}}>
                        <button className="btn btn-line" style={{padding:'7px 12px', fontSize: 11}}>Decline</button>
                        <button className="btn btn-dark" style={{padding:'7px 12px', fontSize: 11}}>Accept</button>
                      </div>
                    ) : (
                      <span className="chip" style={{background:'rgba(47,163,107,0.10)', borderColor:'rgba(47,163,107,0.30)', color:'var(--green)'}}>
                        <Icon.Check/> Confirmed
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Right rail — AI matches */}
            <div style={{
              padding: 24,
              borderLeft:'1px solid var(--line)',
              background:'linear-gradient(180deg, rgba(18,59,122,0.04), transparent)',
            }}>
              <div style={{display:'flex', alignItems:'center', gap: 6, marginBottom: 4}}>
                <span style={{
                  width: 22, height: 22, borderRadius: 6,
                  background:'linear-gradient(135deg, #9C6CFF, #2E9BE8)',
                  color:'white', display:'inline-flex', alignItems:'center', justifyContent:'center',
                  fontSize: 11, fontFamily:'JetBrains Mono', fontWeight:700,
                }}>AI</span>
                <div className="display" style={{fontWeight: 600, fontSize: 14, color:'var(--ink)'}}>Investor match</div>
              </div>
              <div style={{fontSize: 12, color:'var(--ink-soft)', marginBottom: 18}}>Ranked by fit, mandate alignment, and prior LP activity.</div>

              <div style={{display:'grid', gap: 8}}>
                {matches.map((m, i) => (
                  <div key={m.name} style={{
                    background:'white', border:'1px solid var(--line)', borderRadius: 12,
                    padding: 14,
                  }}>
                    <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap: 8}}>
                      <div style={{flex: 1, minWidth: 0}}>
                        <div className="display" style={{fontWeight: 600, fontSize: 13, color:'var(--ink)'}}>{m.name}</div>
                        <div className="mono" style={{fontSize: 10, color:'var(--ink-soft)', marginTop: 2, letterSpacing:'0.05em'}}>{m.type}</div>
                      </div>
                      <div style={{
                        display:'flex', flexDirection:'column', alignItems:'flex-end', flexShrink: 0,
                      }}>
                        <div className="display" style={{fontWeight: 700, fontSize: 16, color: '#2FA36B'}}>{m.fit}%</div>
                        <div className="mono" style={{fontSize: 9, color:'var(--ink-soft)', letterSpacing:'0.15em'}}>FIT</div>
                      </div>
                    </div>
                    <div style={{height: 4, marginTop: 10, background:'rgba(18,59,122,0.08)', borderRadius: 4, overflow:'hidden'}}>
                      <div style={{width: `${m.fit}%`, height:'100%', background: 'linear-gradient(90deg, #2FA36B, #35C3D6)'}}/>
                    </div>
                    <div style={{marginTop: 10, fontSize: 11, color:'var(--ink-soft)'}}>{m.focus}</div>
                  </div>
                ))}
              </div>

              <button className="btn btn-line" style={{marginTop: 16, padding:'10px 14px', fontSize: 12, width:'100%', justifyContent:'center'}}>
                View all 28 matches <Icon.Arrow/>
              </button>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 1100px) { .net-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

Object.assign(window, { Networking });
