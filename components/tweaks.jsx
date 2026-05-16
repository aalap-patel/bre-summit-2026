// Tweaks panel — exposes accent palette, heading font, hero variant
function BRETweaks({ tweaks, setTweak }) {
  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Accent palette"/>
      <TweakColor
        label="Accent"
        options={['#F26722','#2FA36B','#35C3D6','#2E9BE8','#9C6CFF']}
        value={tweaks.accent}
        onChange={v=>setTweak('accent', v)}
      />
      <TweakSection label="Type & tone"/>
      <TweakRadio
        label="Display"
        options={[
          {label:'Sora', value:'Sora'},
          {label:'Jakarta', value:'Plus Jakarta Sans'},
        ]}
        value={tweaks.displayFont}
        onChange={v=>setTweak('displayFont', v)}
      />
      <TweakRadio
        label="Background"
        options={[
          {label:'Warm', value:'warm'},
          {label:'Cool', value:'cool'},
          {label:'Dark', value:'dark'},
        ]}
        value={tweaks.bgTone}
        onChange={v=>setTweak('bgTone', v)}
      />
      <TweakSection label="Hero motion"/>
      <TweakToggle
        label="Particles"
        value={tweaks.particles}
        onChange={v=>setTweak('particles', v)}
      />
      <TweakToggle
        label="Turbines"
        value={tweaks.turbines}
        onChange={v=>setTweak('turbines', v)}
      />
    </TweaksPanel>
  );
}

Object.assign(window, { BRETweaks });
