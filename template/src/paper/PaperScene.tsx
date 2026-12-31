// Keluarga kertas & cetak: satu adegan SVG (emu berlari di ladang, judul, matahari) digambar sepuluh cara.
// Tiap gaya punya cara gambar sendiri: potongan kertas (bayangan + tekstur), kolase (tempelan + selotip),
// cetak biru (garis putih yang tergambar), papan tulis (kapur), dan zine dua warna (overprint + halftone).
// Palet dan karakter gaya sama dengan styles/catalog.json.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

export type PaperLook = 'potongan-kertas' | 'kolase-majalah' | 'blueprint' | 'papan-tulis' | 'zine-riso' | 'garis-mendidih' | 'peta-relief-kertas' | 'kolase-retro' | 'seni-satu-garis' | 'editorial-kolase';
export const PAPER_LOOKS: PaperLook[] = ['potongan-kertas', 'kolase-majalah', 'blueprint', 'papan-tulis', 'zine-riso', 'garis-mendidih', 'peta-relief-kertas', 'kolase-retro', 'seni-satu-garis', 'editorial-kolase'];
export const PAPER_FRAMES = 150; // 5 detik

type Spec = {bg: string; ink: string; accent: string; ground: string; title: string; line: boolean};
const SPEC: Record<PaperLook, Spec> = {
  'potongan-kertas': {bg: '#f4ecd8', ink: '#2d6a4f', accent: '#d1495b', ground: '#e9dfc4', title: '#2d2a26', line: false},
  'kolase-majalah': {bg: '#fefae0', ink: '#264653', accent: '#e76f51', ground: '#e8dcb5', title: '#264653', line: false},
  'blueprint': {bg: '#1d3f8f', ink: '#e8f1ff', accent: '#7fb2ff', ground: '#1d3f8f', title: '#e8f1ff', line: true},
  'papan-tulis': {bg: '#2b3a33', ink: '#f7f7f2', accent: '#f4d35e', ground: '#2b3a33', title: '#f7f7f2', line: true},
  'zine-riso': {bg: '#f8f4e3', ink: '#ff5a5f', accent: '#1b998b', ground: '#f8f4e3', title: '#1b1b1b', line: false},
  'garis-mendidih': {bg: '#fbf7ec', ink: '#26242b', accent: '#f0705a', ground: '#e8dcc3', title: '#26242b', line: true},
  'peta-relief-kertas': {bg: '#dfe3c3', ink: '#33523f', accent: '#d95d39', ground: '#a9bf86', title: '#33523f', line: false},
  'kolase-retro': {bg: '#e9dfc8', ink: '#1d1a17', accent: '#c8321f', ground: '#d8c9a3', title: '#1d1a17', line: false},
  'seni-satu-garis': {bg: '#f4f1ea', ink: '#0b0b0c', accent: '#e8a33d', ground: '#e3d9c6', title: '#0b0b0c', line: true},
  'editorial-kolase': {bg: '#2f6bd6', ink: '#f6c332', accent: '#f2762e', ground: '#2456ad', title: '#ffffff', line: false},
};

// bentuk emu dalam koordinat lokal ~350 x 400
const BODY = 'M40,200 Q60,120 150,140 Q230,150 240,220 Q230,300 150,300 Q60,300 40,200 Z';
const NECK = 'M200,170 Q230,90 255,45';
const HEAD = 'M220,40 Q230,0 265,8 Q300,16 290,44 Q280,70 250,66 Q226,62 220,40 Z';
const BEAK = 'M288,28 L340,40 L288,50 Z';
const LEG1 = 'M110,290 L100,400';
const LEG2 = 'M170,290 L180,400';
const GROUND_Y = 1440;
const EMU_SCALE = 1.6;

export const PaperScene: React.FC<{look: PaperLook}> = ({look}) => {
  const f = useCurrentFrame();
  const s = SPEC[look];
  const isCollage = look === 'kolase-majalah' || look === 'kolase-retro' || look === 'editorial-kolase';
  const hasShadow = look === 'potongan-kertas' || look === 'peta-relief-kertas' || look === 'editorial-kolase';
  const run = interpolate(f, [0, PAPER_FRAMES - 20], [-260, 240], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const draw = interpolate(f, [0, 60], [1, 0], {extrapolateRight: 'clamp'}); // dash offset: 1 -> 0 = tergambar penuh
  const bob = Math.sin(f * 0.5) * 10;
  const emuTy = GROUND_Y - 400 * EMU_SCALE + bob;
  const emuTx = 300 + run;

  // gaya garis: setiap bentuk digambar dengan dash
  const lineProps = {fill: 'none', stroke: s.ink, strokeWidth: 10, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const,
    pathLength: 1, strokeDasharray: '1 1', strokeDashoffset: draw};
  const fillProps = {fill: s.ink, stroke: 'none'};

  const shape = (d: string, key: string, extra: {fill?: boolean} = {}) =>
    s.line ? <path key={key} d={d} {...lineProps} /> : <path key={key} d={d} {...(extra.fill === false ? {fill: 'none', stroke: s.ink, strokeWidth: 14} : fillProps)} />;

  return (
    <AbsoluteFill style={{background: s.bg, overflow: 'hidden'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        <defs>
          <filter id="paper" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="4" result="n" />
            <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.2 0.9" />
          </filter>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="10" dy="14" stdDeviation="8" floodColor="#000" floodOpacity="0.35" />
          </filter>
          <filter id="chalk" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="2" result="t" />
            <feDisplacementMap in="SourceGraphic" in2="t" scale="7" />
          </filter>
          <pattern id="halftone" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="7" cy="7" r="3.8" fill={s.accent} />
          </pattern>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M60 0 L0 0 0 60" fill="none" stroke="#7fb2ff" strokeOpacity="0.25" strokeWidth="2" />
          </pattern>
        </defs>

        {look === 'blueprint' && <rect width="1080" height="1920" fill="url(#grid)" />}

        {/* matahari */}
        <g filter={hasShadow ? 'url(#shadow)' : look === 'papan-tulis' ? 'url(#chalk)' : undefined}>
          {s.line && look !== 'garis-mendidih'
            ? <circle cx="800" cy="540" r="130" {...lineProps} />
            : <circle cx="800" cy="540" r="130" fill={s.accent} style={look === 'zine-riso' ? {mixBlendMode: 'multiply'} : undefined} />}
        </g>

        {/* tanah */}
        {look === 'zine-riso' ? null :
          s.line
            ? <path d={`M0 ${GROUND_Y} L1080 ${GROUND_Y}`} {...lineProps} />
            : <rect x="0" y={GROUND_Y} width="1080" height={1920 - GROUND_Y} fill={s.ground} />}

        {/* emu */}
        <g transform={`translate(${emuTx} ${emuTy}) scale(${EMU_SCALE})`}
           filter={hasShadow ? 'url(#shadow)' : look === 'papan-tulis' ? 'url(#chalk)' : undefined}>
          {look === 'zine-riso' && (
            // lapisan kedua: halftone, sedikit meleset (salah register)
            <g transform="translate(14 10)" opacity="0.9">
              <path d={BODY} fill="url(#halftone)" />
            </g>
          )}
          {isCollage && (
            <rect x="-30" y="-30" width="420" height="460" fill="#fff" transform="rotate(-3 180 200)" style={{filter: 'drop-shadow(6px 8px 6px rgba(0,0,0,.3))'}} />
          )}
          <g style={look === 'zine-riso' ? {mixBlendMode: 'multiply'} : undefined}>
            {s.line ? (
              <>
                <path d={NECK} {...lineProps} strokeWidth={34} />
                {shape(BODY, 'b')}{shape(HEAD, 'h')}{shape(BEAK, 'k')}
                {shape(LEG1, 'l1', {fill: false})}{shape(LEG2, 'l2', {fill: false})}
              </>
            ) : (
              <>
                <path d={NECK} fill="none" stroke={s.ink} strokeWidth={46} strokeLinecap="round" />
                {shape(BODY, 'b')}{shape(HEAD, 'h')}{shape(BEAK, 'k')}
                {shape(LEG1, 'l1', {fill: false})}{shape(LEG2, 'l2', {fill: false})}
              </>
            )}
          </g>
        </g>

        {/* judul */}
        {isCollage && (
          <rect x="40" y="170" width="1000" height="150" fill="#e76f51" transform="rotate(-2 540 245)" />
        )}
        <text x="60" y="290" fontSize="84" fontWeight="700" fontFamily="Georgia, DejaVu Serif, serif"
              fill={isCollage ? '#fff' : s.title} opacity={interpolate(f, [0, 20], [0, 1], {extrapolateRight: 'clamp'})}
              style={look === 'papan-tulis' ? {filter: 'url(#chalk)'} : undefined}>
          Perang Emu 1932
        </text>
        {look === 'zine-riso' && <text x="120" y="1000" fontSize="36" fontFamily="DejaVu Sans Mono, monospace" fill="#ff5a5f">no. 1 · edisi cetak</text>}
        {look === 'potongan-kertas' && <rect width="1080" height="1920" filter="url(#paper)" opacity="0.35" style={{mixBlendMode: 'multiply'}} />}
      </svg>
    </AbsoluteFill>
  );
};
