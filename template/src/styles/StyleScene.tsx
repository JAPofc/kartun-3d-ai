// Renderer galeri gaya: satu komposisi demo STYLE-<id> (5 detik, 150 frame)
// untuk tiap gaya katalog yang tidak punya renderer cerita penuh.
// Adegan per gaya ada di scenes.tsx; palet & parameter dari spec.ts (styles/catalog.json).
// Status ini adalah renderer DEMO/preview — bukan renderer cerita penuh per gaya.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {STYLE_SPECS} from './spec';
import {renderScene} from './scenes';

export const STYLE_FRAMES = 150; // 5 detik

export const StyleScene: React.FC<{look: string}> = ({look}) => {
  const s = STYLE_SPECS[look];
  if (!s) throw new Error(`gaya galeri tidak dikenal: ${look}`);
  const f = useCurrentFrame();
  const t = interpolate(f, [0, STYLE_FRAMES], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const draw = interpolate(f, [0, 60], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const bob = Math.sin(f / 9) * 9;
  const grainOpacity = s.tekstur >= 0.12 ? s.tekstur * 0.55 : 0;

  return (
    <AbsoluteFill style={{background: s.bg, overflow: 'hidden'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        <defs>
          <pattern id="fxScan" width={8} height={8} patternUnits="userSpaceOnUse">
            <rect width={8} height={3} fill={s.ink} opacity={0.22} />
          </pattern>
          <pattern id="fxHalf" width={36} height={36} patternUnits="userSpaceOnUse" patternTransform="rotate(15)">
            <circle cx={18} cy={18} r={7} fill={s.accent} opacity={0.4} />
          </pattern>
          <pattern id="fxPix" width={48} height={48} patternUnits="userSpaceOnUse">
            <rect width={48} height={48} fill="none" stroke={s.ink} strokeWidth={2} opacity={0.25} />
          </pattern>
          <radialGradient id="fxVig" cx="0.5" cy="0.48" r="0.85">
            <stop offset="0.58" stopColor="#000000" stopOpacity="0" />
            <stop offset="1" stopColor="#000000" stopOpacity="0.38" />
          </radialGradient>
          <radialGradient id="fxGlow" cx="0.5" cy="0.5" r="0.55">
            <stop offset="0" stopColor={s.accent} stopOpacity="0.32" />
            <stop offset="1" stopColor={s.accent} stopOpacity="0" />
          </radialGradient>
          <filter id="fxGrain">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="4" result="n" />
            <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.8 -0.2" />
          </filter>
        </defs>

        {/* adegan khas gaya */}
        {renderScene(s, {f, t, bob, draw})}

        {/* efek overlay khas gaya */}
        {s.fx === 'scan' && <rect width={1080} height={1920} fill="url(#fxScan)" />}
        {s.fx === 'halftone' && <rect width={1080} height={1920} fill="url(#fxHalf)" />}
        {s.fx === 'pixel' && <rect width={1080} height={1920} fill="url(#fxPix)" />}
        {s.fx === 'glow' && <rect width={1080} height={1920} fill="url(#fxGlow)" />}
        {grainOpacity > 0 && <rect width={1080} height={1920} filter="url(#fxGrain)" opacity={grainOpacity} />}
        <rect width={1080} height={1920} fill="url(#fxVig)" />

        {/* judul gaya + palet katalog */}
        <text x={60} y={148} fontSize={60} fontWeight={800} fill={s.ink} fontFamily="Arial, DejaVu Sans, sans-serif">{s.nama}</text>
        <text x={62} y={202} fontSize={30} fill={s.ink} opacity={0.78} fontFamily="monospace">{s.id} · {s.keluarga}</text>
        <rect x={884} y={84} width={136} height={54} rx={27} fill={s.ink} />
        <text x={952} y={122} textAnchor="middle" fontSize={28} fontWeight={700} fill={s.bg} fontFamily="monospace">9:16</text>

        <text x={60} y={1832} fontSize={30} fill={s.ink} opacity={0.8} fontFamily="monospace">STYLE-{s.id} · demo 5 detik</text>
        {s.palet.map((col, i) => (
          <circle key={i} cx={892 + i * 62} cy={1812} r={24} fill={col} stroke={s.ink} strokeWidth={3} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
