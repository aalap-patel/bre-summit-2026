const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#F26722",
  "displayFont": "Sora",
  "bgTone": "warm",
  "particles": true,
  "turbines": true
}/*EDITMODE-END*/;

function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [registerOpen, setRegisterOpen] = React.useState(false);

  // Apply tweaks as CSS variables on :root
  React.useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--orange', tweaks.accent);
    // background tone
    const tones = {
      warm: { bg:'#F7F6F2', surface:'#ECF1F8' },
      cool: { bg:'#EEF3F8', surface:'#E2EAF3' },
      dark: { bg:'#0F1A2A', surface:'#1A2944' },
    };
    const t = tones[tweaks.bgTone] || tones.warm;
    root.style.setProperty('--bg', t.bg);
    if (tweaks.bgTone === 'dark') {
      root.style.setProperty('--ink', '#F2F4F8');
      root.style.setProperty('--ink-soft', '#9FB6D7');
    } else {
      root.style.setProperty('--ink', '#222222');
      root.style.setProperty('--ink-soft', '#5b5d63');
    }
    // display font override
    const styleEl = document.getElementById('display-font-override') || (() => {
      const el = document.createElement('style'); el.id = 'display-font-override'; document.head.appendChild(el); return el;
    })();
    styleEl.textContent = `.display, .h-display, h1, h2, h3, h4 { font-family: '${tweaks.displayFont}', 'Sora', sans-serif !important; }`;
  }, [tweaks]);

  return (
    <>
      <Nav onOpenRegister={()=>setRegisterOpen(true)}/>
      <Hero onOpenRegister={()=>setRegisterOpen(true)}/>
      <Leadership/>
      <Ecosystem/>
      <StatsLive/>
      <Programme/>
      <Exhibition/>
      <Networking/>
      <VenueMap/>
      <MediaHub/>
      <Footer/>
      <FloatingCTA onOpen={()=>setRegisterOpen(true)}/>
      <RegisterModal open={registerOpen} onClose={()=>setRegisterOpen(false)}/>
      <BRETweaks tweaks={tweaks} setTweak={setTweak}/>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
