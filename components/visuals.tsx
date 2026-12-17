/* Original CSS/SVG illustrations that recreate the *kind* of visual used in each section. */
import React from 'react';

export function HeroScene() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#2d3a3f]">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(120% 90% at 70% 10%, #7f93a0 0%, #4b5f68 35%, #26343a 70%, #172125 100%)' }} />
      <svg className="absolute inset-0 h-full w-full opacity-70" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <defs><filter id="bl"><feGaussianBlur stdDeviation="6" /></filter></defs>
        <g filter="url(#bl)" fill="#16221f">
          <ellipse cx="120" cy="260" rx="170" ry="210" /><ellipse cx="330" cy="120" rx="110" ry="90" />
          <ellipse cx="1030" cy="470" rx="230" ry="240" /><ellipse cx="900" cy="640" rx="260" ry="150" /><ellipse cx="1170" cy="200" rx="150" ry="130" />
        </g>
        <ellipse cx="280" cy="700" rx="230" ry="330" fill="#b88f78" opacity=".55" filter="url(#bl)" />
      </svg>
      <svg className="absolute bottom-[6%] right-[8%] w-[34%] sm:bottom-auto sm:right-[12%] sm:top-[33%] sm:w-[22%]" style={{ animation: 'drift 7s ease-in-out infinite' }} viewBox="0 0 220 110" aria-hidden>
        <g fill="#e9e6df" stroke="#9b9a96">
          <ellipse cx="45" cy="30" rx="38" ry="9" /><ellipse cx="175" cy="30" rx="38" ry="9" /><ellipse cx="62" cy="82" rx="34" ry="8" /><ellipse cx="158" cy="82" rx="34" ry="8" />
          <path d="M45 34 L100 60 M175 34 L120 60 M62 80 L100 66 M158 80 L120 66" strokeWidth="5" />
          <rect x="85" y="48" width="50" height="28" rx="12" fill="#c9a28b" stroke="#8c6b57" />
        </g>
      </svg>
      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />
    </div>
  );
}

export function LidarViz({ className = '' }: { className?: string }) {
  const rings = Array.from({ length: 13 }, (_, i) => i);
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-[#0f0f10] ${className}`}>
      <svg viewBox="0 0 640 460" className="h-full w-full" aria-hidden>
        {rings.map((i) => (
          <ellipse key={i} cx="320" cy="215" rx={70 + i * 24} ry={30 + i * 11} fill="none" stroke="#e8e8e8" strokeWidth="1.3" strokeDasharray="1.5 5" opacity={0.95 - i * 0.045} />
        ))}
        <ellipse cx="320" cy="215" rx="70" ry="30" fill="#0f0f10" />
        {[...Array(70)].map((_, i) => <circle key={i} cx={(i * 97) % 640} cy={(i * 53) % 150} r="1.1" fill="#bbb" opacity=".7" />)}
        <g fill="none" stroke="#bdbdbd" strokeWidth="1.2"><rect x="410" y="60" width="26" height="40" rx="2" /><rect x="440" y="48" width="22" height="34" rx="2" /><rect x="120" y="45" width="26" height="40" rx="2" /><rect x="200" y="30" width="22" height="34" rx="2" /><rect x="520" y="85" width="40" height="62" rx="3" /></g>
        <g fill="rgba(255,255,255,.14)" stroke="#e5e5e5" strokeWidth="1.2"><path d="M130 300 l70 -30 l55 22 l-70 36z" /><path d="M130 300 v60 l55 28 v-60" /><path d="M255 292 v62 l-70 34" /></g>
        <g fill="rgba(255,255,255,.2)" stroke="#f0f0f0" strokeWidth="1.2"><path d="M290 290 l70 -30 l45 20 l-70 32z" /><path d="M290 290 v100 l45 26 v-100" /><path d="M405 280 v102 l-70 34" /></g>
      </svg>
      <span className="absolute left-[8%] top-[62%] rounded bg-white px-2 py-1 font-mono text-[11px] shadow">Car (0)</span>
      <span className="absolute left-[38%] top-[44%] rounded bg-lime px-2 py-1 font-mono text-[11px] shadow">Prediction Car (1) 0.85</span>
      <span className="absolute left-[52%] top-[53%] h-8 w-8 rounded-full border-2 border-white bg-gradient-to-br from-amber-200 to-stone-500" />
    </div>
  );
}

export function CurateViz({ className = '' }: { className?: string }) {
  const bub = [[60, 40, 6], [105, 98, 13], [190, 70, 50], [100, 160, 36], [230, 150, 36], [150, 210, 13], [215, 220, 39], [270, 260, 36], [180, 285, 41]];
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-[#e9ebe6] ${className}`}>
      <div className="absolute left-[6%] top-[12%] h-[76%] w-[58%] rounded-xl bg-[#dfe2dc]">
        <svg viewBox="0 0 330 330" className="h-full w-full" aria-hidden>
          <polygon points="30,100 150,40 250,80 280,250 70,300 20,160" fill="none" stroke="#6d3de8" strokeWidth="1.6" strokeDasharray="3 4" />
          {bub.map(([x, y, n], i) => <g key={i}><circle cx={x} cy={y} r="16" fill={n === 36 && i === 4 ? '#6d3de8' : '#c3c6c0'} /><text x={x} y={y + 4} textAnchor="middle" fontSize="10" fill={i === 4 ? '#fff' : '#333'}>{n}</text></g>)}
          <text x="120" y="80" fontSize="11" letterSpacing="3" fill="#99a">REGION</text>
        </svg>
      </div>
      <div className="absolute right-[7%] top-[22%] w-[44%] rounded-xl bg-white p-2 shadow-xl">
        <div className="aspect-[4/3] rounded-lg" style={{ background: 'linear-gradient(135deg,#59666b,#cfd4d2 45%,#6f7d78)' }}>
          <svg viewBox="0 0 160 120" className="h-full w-full" aria-hidden><path d="M60 110 L70 50 L90 20 L105 30 L92 60 L100 110z" fill="#f2f2f2" /><path d="M105 110 q10 -70 30 -90 q4 50 -6 90z" fill="#a6e40e" opacity=".6" /></svg>
        </div>
        <p className="mt-2 rounded-full bg-black/5 px-3 py-1 font-mono text-[11px]">humanoid-robot_938.mp4</p>
      </div>
    </div>
  );
}

function Wave({ tone }: { tone: 'a' | 'b' }) {
  return <div className="flex h-10 items-center gap-[2px]">{[...Array(46)].map((_, i) => <span key={i} className="w-[3px] rounded bg-ink" style={{ height: `${10 + ((i * 37) % 28)}px`, opacity: i > 22 ? 0.2 : 0.85 - (tone === 'b' ? 0.05 : 0) }} />)}</div>;
}
export function EvalViz({ className = '' }: { className?: string }) {
  const face = (c1: string, c2: string) => <div className="aspect-[4/3] w-full overflow-hidden rounded-md" style={{ background: `linear-gradient(160deg,${c1},${c2})` }}><svg viewBox="0 0 120 90" className="h-full w-full" aria-hidden><circle cx="60" cy="36" r="17" fill="#d9a98b" /><path d="M38 90 q0 -30 22 -30 q22 0 22 30z" fill="#6f87a8" /><path d="M42 30 q18 -26 36 0 q-4 -12 -18 -12 q-14 0 -18 12z" fill="#2b1d17" /></svg></div>;
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-[#e4e4dd] ${className}`}>
      <div className="absolute inset-[10%] rounded-md bg-white p-4 shadow-sm">
        <p className="text-sm">Which model output is more realistic?</p>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {(['a', 'b'] as const).map((k) => (
            <div key={k} className="rounded-lg border border-line p-2">
              <div className="relative">{k === 'a' ? face('#c9ccd0', '#8c9099') : face('#d6d9de', '#9aa0ab')}<span className={`absolute left-2 top-2 rounded px-1.5 py-0.5 text-[10px] ${k === 'a' ? 'bg-[#6d28d9] text-white' : 'bg-black/10'}`}>Model {k.toUpperCase()}</span></div>
              <Wave tone={k} />
            </div>
          ))}
        </div>
        <div className="mt-4 h-[3px] rounded bg-black/20"><div className="relative -top-[6px] left-[22%] h-4 w-4 rounded-full border-2 border-black/50 bg-white" /></div>
        <div className="flex justify-between text-[11px]"><span>Definite Left</span><span>No preference</span><span>Definite Right</span></div>
      </div>
    </div>
  );
}

/** Photographic-style panel stand-ins for the three Data-as-a-Service cards. */
export function ScenePanel({ kind, className = '' }: { kind: 'arms' | 'teleop' | 'warehouse'; className?: string }) {
  const bg = { arms: 'linear-gradient(180deg,#8ea3b8,#c9d4de 60%,#aab5bd)', teleop: 'linear-gradient(120deg,#6b5a46,#b79f84 50%,#3b3a35)', warehouse: 'linear-gradient(120deg,#c7a67f,#a98760 55%,#7a8186)' }[kind];
  return (
    <div className={`relative overflow-hidden rounded-xl ${className}`} style={{ background: bg }}>
      <svg viewBox="0 0 400 180" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
        {kind === 'arms' && <g stroke="#f4f4f2" strokeWidth="11" strokeLinecap="round" fill="none"><path d="M70 180 L100 110 L170 60" /><path d="M250 180 L240 100 L300 40 L350 60" /><circle cx="170" cy="60" r="9" fill="#e6e6e4" /><circle cx="300" cy="40" r="9" fill="#e6e6e4" /></g>}
        {kind === 'teleop' && <g fill="#111"><rect x="30" y="70" width="70" height="110" rx="6" /><path d="M140 180 L160 80 L230 50 L260 80 L240 180z" /><path d="M280 180 L300 60 L360 40 L390 180z" opacity=".9" /><circle cx="170" cy="75" r="4" fill="#3dff6b" /><circle cx="305" cy="62" r="4" fill="#3dff6b" /></g>}
        {kind === 'warehouse' && <g><rect x="0" y="95" width="400" height="85" fill="#55595b" opacity=".7" />{[...Array(10)].map((_, i) => <rect key={i} x={i * 42 - 4} y="110" width="30" height="70" fill="#2a2b2c" opacity=".7" />)}<rect x="20" y="20" width="140" height="75" fill="#b69668" /><circle cx="270" cy="110" r="9" fill="#34d399" /><path d="M300 30 l80 -10 v90 l-80 20z" fill="#80878d" /></g>}
      </svg>
    </div>
  );
}

export function DotsViz({ className = '' }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-[#e8f0dc] ${className}`}>
      <svg viewBox="0 0 400 420" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <defs><pattern id="dots" width="9" height="11" patternUnits="userSpaceOnUse"><ellipse cx="4.5" cy="5.5" rx="2.6" ry="3.6" fill="#6aa512" /></pattern>
          <mask id="m"><rect width="400" height="420" fill="#000" /><path d="M0 20 Q80 -10 150 40 T300 30 Q360 10 400 40 V120 Q330 90 300 140 L290 200 Q260 160 230 190 Q200 130 120 150 Q50 170 0 130z" fill="#fff" /><path d="M210 290 Q260 250 330 280 Q380 310 400 360 V420 H200z" fill="#fff" /></mask></defs>
        <rect width="400" height="420" fill="url(#dots)" mask="url(#m)" />
      </svg>
    </div>
  );
}

export function MiniBars({ className = '' }: { className?: string }) {
  return <div className={`flex items-end gap-1.5 ${className}`}>{[40, 62, 48, 80, 66, 92, 74, 100].map((h, i) => <span key={i} className="w-full rounded-t bg-ink/80" style={{ height: `${h}%`, opacity: 0.35 + i * 0.08 }} />)}</div>;
}
