// Section 10: Footer + Register modal
function Footer() {
  return (
    <footer style={{
      background:'#0A2552', color:'white',
      paddingTop: 80, paddingBottom: 30,
      position:'relative', overflow:'hidden',
    }}>
      <div style={{position:'absolute', inset: 0, opacity: 0.4}}>
        <svg width="100%" height="100%" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1600 800">
          <defs>
            <radialGradient id="fg1"><stop offset="0%" stopColor="#2FA36B" stopOpacity="0.4"/><stop offset="100%" stopColor="#2FA36B" stopOpacity="0"/></radialGradient>
            <radialGradient id="fg2"><stop offset="0%" stopColor="#F26722" stopOpacity="0.35"/><stop offset="100%" stopColor="#F26722" stopOpacity="0"/></radialGradient>
            <pattern id="fg" x="0" y="0" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M48 0H0V48" fill="none" stroke="rgba(255,255,255,0.05)"/>
            </pattern>
          </defs>
          <rect width="1600" height="800" fill="url(#fg)"/>
          <circle cx="100" cy="600" r="280" fill="url(#fg1)"/>
          <circle cx="1500" cy="200" r="280" fill="url(#fg2)"/>
        </svg>
      </div>

      <div className="container" style={{position:'relative'}}>
        {/* Newsletter / CTA strip */}
        <div style={{
          padding:'40px 36px',
          borderRadius: 24,
          background:'rgba(255,255,255,0.04)',
          border:'1px solid rgba(255,255,255,0.10)',
          display:'grid', gridTemplateColumns:'1fr 1fr', gap: 32,
          marginBottom: 56,
        }} className="footer-cta">
          <div>
            <h3 className="h-display" style={{fontSize: 32, margin: 0, color:'white'}}>
              Receive the official summit briefing
            </h3>
            <p style={{marginTop: 12, fontSize: 14, color:'rgba(255,255,255,0.7)', maxWidth: 480}}>
              Curated dispatches, programme additions, and investment pipeline alerts — delivered weekly until convening.
            </p>
          </div>
          <form onSubmit={e=>e.preventDefault()} style={{
            display:'flex', alignItems:'center', gap: 8,
            padding: 6, background:'rgba(255,255,255,0.08)',
            border:'1px solid rgba(255,255,255,0.12)', borderRadius: 999,
            height: 'fit-content', alignSelf:'center',
          }}>
            <input placeholder="diplomat@your.org" style={{
              flex: 1, background:'transparent', border:'none', outline:'none',
              padding:'14px 18px', fontSize: 14, color:'white', fontFamily:'Inter',
            }}/>
            <button className="btn btn-primary" style={{padding:'12px 20px', fontSize: 13}}>Subscribe <Icon.Arrow/></button>
          </form>
        </div>

        {/* Top grid */}
        <div style={{display:'grid', gridTemplateColumns:'1.4fr 1fr 1fr 1fr', gap: 40}} className="footer-grid">
          <div>
            <div style={{display:'flex', alignItems:'center', gap: 14}}>
              <img src={(window.__resources && window.__resources.logoLight) || "assets/bre-logo-light.svg"} alt="BRE Summit 2026" style={{height: 56, width:'auto', display:'block'}}/>
            </div>
            <p style={{marginTop: 22, fontSize: 13, color:'rgba(255,255,255,0.65)', maxWidth: 380, lineHeight: 1.55}}>
              Convened under the aegis of the Ministry of New & Renewable Energy, Government of India, in partnership with the International Solar Alliance and the Confederation of Indian Industry.
            </p>

            <div style={{marginTop: 24}}>
              <div className="mono" style={{fontSize: 10, letterSpacing:'0.2em', color:'rgba(255,255,255,0.5)', marginBottom: 10}}>CONVENING PARTNERS</div>
              <div style={{display:'flex', gap: 10, flexWrap:'wrap'}}>
                {['MNRE', 'ISA', 'CII', 'IREDA', 'MEA', 'PMO'].map(p => (
                  <span key={p} style={{
                    padding:'6px 12px', borderRadius: 8,
                    background:'rgba(255,255,255,0.06)',
                    border:'1px solid rgba(255,255,255,0.10)',
                    fontSize: 11, fontFamily:'Sora', fontWeight: 600,
                    color:'rgba(255,255,255,0.85)',
                  }}>{p}</span>
                ))}
              </div>
            </div>
          </div>

          {[
            ['Summit', ['About','Programme','Speakers','Exhibition','ISA Assembly','Investor Roundtables']],
            ['Participate', ['Register','Become Exhibitor','Become Sponsor','Media accreditation','Volunteer','Travel & visa']],
            ['Resources', ['Press kit','Annual report','Policy briefs','Accessibility','Code of conduct','Contact']],
          ].map(([h, items]) => (
            <div key={h}>
              <div className="display" style={{fontWeight: 600, fontSize: 13, color:'white', marginBottom: 16, letterSpacing:'0.02em'}}>{h}</div>
              <div style={{display:'grid', gap: 10}}>
                {items.map(i => (
                  <a key={i} href="#" style={{color:'rgba(255,255,255,0.65)', fontSize: 13, textDecoration:'none'}}>{i}</a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div style={{
          marginTop: 56, paddingTop: 24,
          borderTop: '1px solid rgba(255,255,255,0.10)',
          display:'flex', justifyContent:'space-between', alignItems:'center', gap: 16, flexWrap:'wrap',
        }}>
          <div className="mono" style={{fontSize: 11, color:'rgba(255,255,255,0.45)', letterSpacing:'0.1em'}}>
            © 2026 BHARAT RENEWABLE ENERGY SUMMIT · GOVERNMENT OF INDIA · ALL RIGHTS RESERVED
          </div>
          <div style={{display:'flex', gap: 18}}>
            {['Privacy', 'Terms', 'Cookies', 'Sitemap'].map(l => (
              <a key={l} href="#" style={{color:'rgba(255,255,255,0.5)', fontSize: 12, textDecoration:'none'}}>{l}</a>
            ))}
          </div>
          <div style={{display:'flex', gap: 10}}>
            {['X','In','YT','IG'].map(s => (
              <a key={s} href="#" style={{
                width: 32, height: 32, borderRadius: 8,
                background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.10)',
                display:'inline-flex', alignItems:'center', justifyContent:'center',
                color:'rgba(255,255,255,0.7)', fontFamily:'Sora', fontWeight: 600, fontSize: 11,
                textDecoration:'none',
              }}>{s}</a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 980px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
          .footer-cta { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 640px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}

// Register modal
function RegisterModal({ open, onClose }) {
  const [tier, setTier] = React.useState('indian-delegate');
  const [step, setStep] = React.useState(1);
  React.useEffect(() => {
    if (open) { document.body.style.overflow = 'hidden'; } else { document.body.style.overflow = ''; setStep(1); }
  }, [open]);
  if (!open) return null;
  const tiers = [
    { id: 'indian-delegate', label: 'Indian Delegates', price: 'INR 15,000', desc: 'Full programme access · 4 days · networking platform', badge: 'Recommended' },
    { id: 'foreign-delegate', label: 'Foreign Delegates', price: 'USD 200', desc: 'Full programme access · 4 days · networking platform', badge: 'Recommended' },
    { id: 'student-delegate', label: 'Student Delegates', price: 'INR 1,500', desc: 'Full programme access · 4 days · networking platform', badge: 'Recommended' },
    { id: 'exhibition-visitors', label: 'Exhibition Visitors', price: 'Nil', desc: 'With accreditation' },
  ];
  return (
    <div onClick={onClose} style={{
      position:'fixed', inset: 0, zIndex: 200,
      background:'rgba(10, 25, 50, 0.65)',
      backdropFilter:'blur(6px)',
      display:'flex', alignItems:'center', justifyContent:'center',
      padding: 24,
      animation: 'fadeIn .25s ease',
    }}>
      <div onClick={e=>e.stopPropagation()} style={{
        width:'min(560px, 100%)', background:'white', borderRadius: 24, overflow:'hidden',
        boxShadow:'0 60px 120px -30px rgba(0,0,0,0.5)',
        animation: 'fadeUp .35s ease',
      }}>
        <div style={{
          padding: 24,
          background:'linear-gradient(135deg, #123B7A 0%, #0A2552 100%)',
          color:'white', position:'relative',
        }}>
          <button onClick={onClose} style={{
            position:'absolute', top: 18, right: 18,
            width: 36, height: 36, borderRadius:'50%',
            background:'rgba(255,255,255,0.10)', border:'1px solid rgba(255,255,255,0.15)',
            color:'white', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center',
          }}>
            <Icon.Close/>
          </button>
          <div className="eyebrow" style={{color:'rgba(255,255,255,0.7)', marginBottom: 8}}>Step {step} of 3</div>
          <div className="display" style={{fontWeight: 700, fontSize: 24, letterSpacing:'-0.02em'}}>Register for BRE Summit 2026</div>
          <div style={{marginTop: 6, fontSize: 13, color:'rgba(255,255,255,0.7)'}}>14 — 17 October · Bharat Mandapam, New Delhi</div>
          <div style={{marginTop: 18, display:'flex', gap: 4}}>
            {[1,2,3].map(s => (
              <div key={s} style={{flex: 1, height: 3, borderRadius: 2, background: step >= s ? '#F26722' : 'rgba(255,255,255,0.18)'}}/>
            ))}
          </div>
        </div>

        <div style={{padding: 28}}>
          {step === 1 && (
            <>
              <div className="eyebrow" style={{marginBottom: 14}}>Choose your pass</div>
              <div style={{display:'grid', gap: 10}}>
                {tiers.map(t => (
                  <label key={t.id} style={{
                    display:'flex', alignItems:'center', gap: 14, padding: 16,
                    border: tier === t.id ? '2px solid var(--orange)' : '1px solid var(--line)',
                    borderRadius: 14, cursor:'pointer',
                    background: tier === t.id ? '#FFF6F0' : 'white',
                  }}>
                    <input type="radio" checked={tier === t.id} onChange={()=>setTier(t.id)} style={{accentColor:'var(--orange)'}}/>
                    <div style={{flex: 1}}>
                      <div style={{display:'flex', alignItems:'center', gap: 8}}>
                        <div className="display" style={{fontWeight: 600, fontSize: 15, color:'var(--ink)'}}>{t.label}</div>
                        {t.badge && <span style={{padding:'2px 8px', borderRadius: 6, fontSize: 10, fontFamily:'JetBrains Mono', background:'#F26722', color:'white'}}>{t.badge}</span>}
                      </div>
                      <div style={{fontSize: 12, color:'var(--ink-soft)', marginTop: 2}}>{t.desc}</div>
                    </div>
                    <div className="display" style={{fontWeight: 700, fontSize: 16, color:'var(--navy)'}}>{t.price}</div>
                  </label>
                ))}
              </div>
            </>
          )}
          {step === 2 && (
            <>
              <div className="eyebrow" style={{marginBottom: 14}}>Your details</div>
              <div style={{display:'grid', gap: 10}}>
                {[
                  ['Full name', 'Hon. Maria Esposito'],
                  ['Email', 'maria.esposito@org.it'],
                  ['Organisation', 'Ministry of Energy · Italy'],
                  ['Country', 'Italy 🇮🇹'],
                ].map(([l, ph]) => (
                  <label key={l}>
                    <div className="mono" style={{fontSize: 10, letterSpacing:'0.2em', color:'var(--ink-soft)', marginBottom: 6}}>{l.toUpperCase()}</div>
                    <input placeholder={ph} style={{width:'100%', padding:'12px 14px', border:'1px solid var(--line)', borderRadius: 10, fontSize: 13, fontFamily:'Inter'}}/>
                  </label>
                ))}
              </div>
            </>
          )}
          {step === 3 && (
            <div style={{textAlign:'center', padding:'20px 0'}}>
              <div style={{
                width: 64, height: 64, borderRadius:'50%',
                background:'linear-gradient(135deg, #2FA36B, #35C3D6)',
                color:'white', margin:'0 auto',
                display:'flex', alignItems:'center', justifyContent:'center',
              }}>
                <Icon.Check style={{width:28, height:28}}/>
              </div>
              <h4 className="h-display" style={{marginTop: 18, marginBottom: 8, fontSize: 22, color:'var(--navy)'}}>You're confirmed.</h4>
              <p style={{fontSize: 14, color:'var(--ink-soft)', maxWidth: 360, margin:'0 auto'}}>
                Your e‑credential and travel pack will arrive within 24 hours. Welcome to BRE Summit 2026.
              </p>
            </div>
          )}

          <div style={{display:'flex', justifyContent:'space-between', marginTop: 24, gap: 10}}>
            <button onClick={onClose} className="btn btn-line" style={{padding:'12px 18px', fontSize: 13}}>Cancel</button>
            {step < 3 ? (
              <button onClick={()=>setStep(s=>s+1)} className="btn btn-primary" style={{padding:'12px 22px', fontSize: 13}}>
                {step === 1 ? 'Continue' : 'Submit'} <Icon.Arrow/>
              </button>
            ) : (
              <button onClick={onClose} className="btn btn-dark" style={{padding:'12px 22px', fontSize: 13}}>Done</button>
            )}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes fadeIn { from {opacity:0} to {opacity:1} }
      `}</style>
    </div>
  );
}

Object.assign(window, { Footer, RegisterModal });
