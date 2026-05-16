// Inline SVG icons + decorative renewable-energy graphics
const Icon = {
  Menu: (p) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" {...p}><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>,
  Close: (p) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" {...p}><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>,
  Arrow: (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" {...p}><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  ArrowDown: (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" {...p}><path d="M12 5v14M6 13l6 6 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  Play: (p) => <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M6 4l14 8-14 8z"/></svg>,
  Sun: (p) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" {...p}><circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  Wind: (p) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" {...p}><path d="M3 8h11a3 3 0 1 0-3-3M3 16h15a3 3 0 1 1-3 3M3 12h17a3 3 0 1 0-3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  H2: (p) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" {...p}><circle cx="6" cy="12" r="3" stroke="currentColor" strokeWidth="1.4"/><circle cx="18" cy="12" r="3" stroke="currentColor" strokeWidth="1.4"/><circle cx="12" cy="6" r="2" stroke="currentColor" strokeWidth="1.4"/><path d="M8.5 11l2.2-3.4M15.5 11l-2.2-3.4M9 12h6" stroke="currentColor" strokeWidth="1.2"/></svg>,
  Bolt: (p) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" {...p}><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/></svg>,
  Grid: (p) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" {...p}><path d="M3 9h18M3 15h18M9 3v18M15 3v18" stroke="currentColor" strokeWidth="1.4"/></svg>,
  Car: (p) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" {...p}><path d="M4 13l2-5a3 3 0 0 1 3-2h6a3 3 0 0 1 3 2l2 5v5a1 1 0 0 1-1 1h-1a2 2 0 0 1-2-2H8a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1v-5z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/><circle cx="8" cy="14" r="1.2" fill="currentColor"/><circle cx="16" cy="14" r="1.2" fill="currentColor"/></svg>,
  Leaf: (p) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" {...p}><path d="M20 4c0 9-5 16-13 16-2 0-3-1-3-3 0-8 7-13 16-13z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/><path d="M4 20c4-6 8-10 14-12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  Search: (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" {...p}><circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.6"/><path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>,
  Globe: (p) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" {...p}><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" stroke="currentColor" strokeWidth="1.2"/></svg>,
  Pin: (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" {...p}><path d="M12 22s7-7 7-12a7 7 0 1 0-14 0c0 5 7 12 7 12z" stroke="currentColor" strokeWidth="1.4"/><circle cx="12" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.4"/></svg>,
  Calendar: (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" {...p}><rect x="3.5" y="5" width="17" height="16" rx="2" stroke="currentColor" strokeWidth="1.4"/><path d="M3.5 10h17M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  Users: (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" {...p}><circle cx="9" cy="9" r="3.5" stroke="currentColor" strokeWidth="1.4"/><circle cx="17" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.4"/><path d="M2.5 19c.5-3.5 3.5-5.5 6.5-5.5s5.9 2 6.5 5.5M16 14c2.5 0 4.5 1.5 5 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  Plus: (p) => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" {...p}><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>,
  Filter: (p) => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" {...p}><path d="M3 5h18l-7 9v6l-4-2v-4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>,
  Check: (p) => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" {...p}><path d="M4 12l5 5 11-12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
};

// Background renewable graphic — solar orbits with hydrogen molecules + flowing energy lines
function RenewableBackdrop({ density = 1, accent = '#2E9BE8' }) {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"
      style={{position:'absolute', inset:0, width:'100%', height:'100%'}} aria-hidden="true">
      <defs>
        <radialGradient id="solarGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F58A4E" stopOpacity="0.7"/>
          <stop offset="40%" stopColor="#F26722" stopOpacity="0.18"/>
          <stop offset="100%" stopColor="#F26722" stopOpacity="0"/>
        </radialGradient>
        <radialGradient id="tealGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.55"/>
          <stop offset="100%" stopColor={accent} stopOpacity="0"/>
        </radialGradient>
        <linearGradient id="hgrad" x1="0" x2="1">
          <stop offset="0%" stopColor="#35C3D6"/>
          <stop offset="100%" stopColor="#2E9BE8"/>
        </linearGradient>
        <pattern id="grid-fine" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M60 0H0V60" fill="none" stroke="rgba(18,59,122,0.07)" strokeWidth="0.6"/>
        </pattern>
      </defs>
      <rect width="1600" height="900" fill="url(#grid-fine)"/>
      <circle cx="1240" cy="220" r="380" fill="url(#solarGlow)"/>
      <circle cx="220" cy="700" r="320" fill="url(#tealGlow)"/>
      {/* solar orbits */}
      <g transform="translate(1240,220)" className="orbit">
        <circle r="170" fill="none" stroke="rgba(18,59,122,0.22)" strokeWidth="1"/>
        <circle r="240" fill="none" stroke="rgba(18,59,122,0.14)" strokeWidth="1" strokeDasharray="3 6"/>
        <circle r="310" fill="none" stroke="rgba(18,59,122,0.10)" strokeWidth="1"/>
        <circle r="80" fill="#F26722" opacity="0.85"/>
        <circle r="80" fill="url(#solarGlow)" opacity="0.4"/>
        <circle cx="170" cy="0" r="6" fill="#123B7A"/>
        <circle cx="-240" cy="60" r="4" fill="#2FA36B"/>
        <circle cx="220" cy="200" r="5" fill="#35C3D6"/>
      </g>
      {/* flowing energy line */}
      <path d="M -50 600 C 300 540, 480 720, 760 580 S 1280 460, 1700 540" stroke="url(#hgrad)" strokeWidth="1.4" fill="none" className="energy-line" opacity="0.7"/>
      <path d="M -50 660 C 280 620, 520 760, 800 660 S 1300 540, 1700 600" stroke="rgba(47,163,107,0.6)" strokeWidth="1" fill="none" className="energy-line" opacity="0.6"/>
      {/* hydrogen molecule cluster */}
      <g transform="translate(280,640)" opacity="0.65">
        <circle r="22" fill="none" stroke="rgba(18,59,122,0.4)" strokeWidth="1"/>
        <circle cx="38" cy="0" r="12" fill="rgba(53,195,214,0.35)" stroke="rgba(18,59,122,0.5)"/>
        <circle cx="-38" cy="0" r="12" fill="rgba(53,195,214,0.35)" stroke="rgba(18,59,122,0.5)"/>
        <line x1="-26" y1="0" x2="-12" y2="0" stroke="rgba(18,59,122,0.5)"/>
        <line x1="26" y1="0" x2="12" y2="0" stroke="rgba(18,59,122,0.5)"/>
      </g>
    </svg>
  );
}

// Particles canvas — soft floating dots
function Particles({ count = 40, color = 'rgba(18,59,122,0.35)' }) {
  const ref = React.useRef();
  React.useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext('2d');
    let w, h, raf;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener('resize', resize);
    const parts = Array.from({length: count}).map(() => ({
      x: Math.random()*w, y: Math.random()*h,
      vx: (Math.random()-0.5)*0.18, vy: -(Math.random()*0.25+0.05),
      r: Math.random()*1.6 + 0.6, a: Math.random()*0.5+0.2,
    }));
    const tick = () => {
      ctx.clearRect(0,0,w,h);
      parts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.y < -10) { p.y = h+10; p.x = Math.random()*w; }
        if (p.x < -10) p.x = w+10; if (p.x > w+10) p.x = -10;
        ctx.beginPath(); ctx.fillStyle = color.replace(/[\d.]+\)$/, p.a+')');
        ctx.arc(p.x, p.y, p.r, 0, Math.PI*2); ctx.fill();
      });
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, [count, color]);
  return <canvas ref={ref} style={{position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none'}} aria-hidden="true"/>;
}

Object.assign(window, { Icon, RenewableBackdrop, Particles });
