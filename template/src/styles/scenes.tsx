// Adegan demo per gaya galeri (STYLE-<id>): satu SVG 1080x1920 per gaya.
// Pola sama seperti PaperScene: satu adegan pendek (5 detik, 150 frame) yang
// digambar dengan cara khas gayanya — palet dari styles/catalog.json lewat spec.ts,
// ketebalan garis dari kolom `garis`, dan variasi data (batang, garis, partikel)
// di-seed dari id gaya supaya tiap gaya punya gambar yang berbeda-beda.
import React from 'react';
import type {StyleSpec} from './spec';

export type SceneCtx = {f: number; t: number; bob: number; draw: number};
type P = {s: StyleSpec; c: SceneCtx};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const hash = (str: string) => {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};
const seeded = (id: string) => {
  let a = hash(id) || 1;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
const sw = (s: StyleSpec) => 2 + s.garis * 12; // lebar garis dari kolom `garis` katalog

const Rocket: React.FC<{x: number; y: number; k?: number; s: StyleSpec; tilt?: number; flame?: number}> = ({x, y, k = 1, s, tilt = 0, flame = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${k})`}>
    <path d={`M0 ${-190 * flame} L42 0 L-42 0 Z`} fill={s.accent} opacity={0.9} transform={`translate(0 205) scale(1 ${0.7 + flame * 0.3})`} />
    <path d="M0 -210 C70 -140 84 -40 78 60 L64 190 L-64 190 L-78 60 C-84 -40 -70 -140 0 -210 Z" fill={s.ink} stroke={s.bg} strokeWidth={sw(s)} />
    <path d={`M0 -210 C70 -140 84 -40 78 60 L64 190 L-64 190 L-78 60 C-84 -40 -70 -140 0 -210 Z`} fill="none" stroke={s.accent} strokeWidth={3} opacity={0} />
    <circle cx={0} cy={-40} r={38} fill={s.bg} stroke={s.accent} strokeWidth={8} />
    <circle cx={0} cy={-40} r={16} fill={s.accent} />
    <path d="M-72 120 L-150 230 L-64 205 Z" fill={s.accent} />
    <path d="M72 120 L150 230 L64 205 Z" fill={s.accent} />
    <rect x={-64} y={118} width={128} height={16} fill={s.accent} opacity={0.85} />
  </g>
);

const Cube: React.FC<{x: number; y: number; sz: number; a: string; b: string; cc: string; line?: string}> = ({x, y, sz, a, b, cc, line}) => {
  const w = sz;
  const h = sz * 0.5;
  const d = sz * 0.55;
  return (
    <g stroke={line ?? 'none'} strokeWidth={line ? 3 : 0}>
      <polygon points={`${x},${y} ${x + w},${y + h} ${x},${y + 2 * h} ${x - w},${y + h}`} fill={a} />
      <polygon points={`${x - w},${y + h} ${x},${y + 2 * h} ${x},${y + 2 * h + d} ${x - w},${y + h + d}`} fill={b} />
      <polygon points={`${x + w},${y + h} ${x},${y + 2 * h} ${x},${y + 2 * h + d} ${x + w},${y + h + d}`} fill={cc} />
    </g>
  );
};

const SCENES: Record<string, React.FC<P>> = {
  // ---- 3d & sinematik ----
  diorama: ({s, c}) => (
    <g>
      <circle cx={840} cy={430} r={95} fill={s.accent} />
      <path d="M0 1080 Q270 900 540 1040 T1080 1000 L1080 1500 L0 1500 Z" fill={s.accent} opacity={0.75} />
      <path d="M0 1240 Q300 1090 580 1210 T1080 1180 L1080 1520 L0 1520 Z" fill={s.ink} opacity={0.9} />
      {[180, 430, 700].map((x, i) => (
        <g key={i} transform={`translate(${x} ${1130 + (i % 2) * 60})`}>
          <rect x={-70} y={0} width={140} height={120} fill={s.bg} stroke={s.ink} strokeWidth={sw(s)} />
          <polygon points="-90,0 0,-80 90,0" fill={s.accent} stroke={s.ink} strokeWidth={sw(s)} />
          <rect x={-18} y={58} width={36} height={62} fill={s.ink} />
        </g>
      ))}
      {[300, 610, 880].map((x, i) => (
        <g key={i} transform={`translate(${x} ${1240 + (i % 2) * 40})`}>
          <rect x={-8} y={0} width={16} height={80} fill={s.ink} />
          <circle cx={0} cy={-30} r={52} fill={s.accent} stroke={s.ink} strokeWidth={sw(s)} />
        </g>
      ))}
      <ellipse cx={540} cy={1465} rx={520} ry={46} fill={s.ink} opacity={0.18} />
      <rect x={0} y={250} width={1080} height={150} fill={s.bg} opacity={0.35} />
      <rect x={0} y={1500} width={1080} height={170} fill={s.bg} opacity={0.35} />
      <text x={540} y={1440 + c.bob * 0.3} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">dunia kecil · orang kecil</text>
    </g>
  ),
  clay: ({s, c}) => {
    const rnd = seeded(s.id);
    const blobs = Array.from({length: 26}, () => ({x: 140 + rnd() * 800, y: 620 + rnd() * 620, r: 5 + rnd() * 12}));
    const wob = Math.sin(c.f * 0.18) * 4;
    return (
      <g>
        <ellipse cx={540} cy={1330} rx={430} ry={120} fill={s.accent} transform={`rotate(${wob} 540 1330)`} />
        {blobs.slice(0, 8).map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={b.r} fill={s.ink} opacity={0.25} />)}
        <g transform={`translate(300 ${760 + c.bob}) rotate(${wob} 0 0)`}>
          <path d="M-150 180 C-170 40 -80 -150 20 -160 C130 -170 180 -40 160 90 C145 190 60 250 -20 235 C-100 220 -138 260 -150 180 Z" fill={s.ink} transform="rotate(3)" />
          <circle cx={-35} cy={0} r={17} fill={s.bg} /><circle cx={45} cy={-8} r={17} fill={s.bg} />
          <path d="M-40 70 Q5 105 55 65" fill="none" stroke={s.bg} strokeWidth={13} strokeLinecap="round" />
          {blobs.slice(8, 16).map((b, i) => <circle key={i} cx={b.x - 300} cy={(b.y - 760) * 0.55} r={b.r * 0.7} fill={s.bg} opacity={0.3} />)}
        </g>
        <g transform={`translate(790 ${1010 - c.bob}) rotate(${-wob} 0 0)`}>
          <circle r={105} fill={s.accent} stroke={s.accent2} strokeWidth={7} />
          <circle cx={-32} cy={-12} r={13} fill={s.bg} /><circle cx={36} cy={-12} r={13} fill={s.bg} />
          <path d="M-38 42 Q0 72 40 38" fill="none" stroke={s.bg} strokeWidth={11} strokeLinecap="round" />
        </g>
        <path d="M120 1420 Q540 1340 960 1420" fill="none" stroke={s.ink} strokeWidth={16} strokeLinecap="round" opacity={0.6} />
        <text x={540} y={1540} textAnchor="middle" fontSize={36} fill={s.ink} fontFamily="monospace">tanah liat · sidik jari nyata</text>
      </g>
    );
  },
  lowpoly: ({s, c}) => {
    const rnd = seeded(s.id);
    const tris = Array.from({length: 14}, (_, i) => ({x: 60 + i * 72 + rnd() * 24, y: 700 + rnd() * 290, w: 120 + rnd() * 160, h: 180 + rnd() * 260, o: rnd()}));
    return (
      <g>
        <circle cx={830} cy={420} r={80} fill={s.accent} opacity={0.85} />
        {s.variant === 'city' ? (
          <g>
            {tris.map((b, i) => (
              <g key={i}>
                <rect x={b.x} y={b.y + 60} width={b.w * 0.78} height={b.h - 60} fill={i % 2 ? s.ink : s.accent} opacity={0.95} />
                <polygon points={`${b.x},${b.y + 60} ${b.x + b.w * 0.39},${b.y} ${b.x + b.w * 0.78},${b.y + 60}`} fill={s.accent2} opacity={0.85} />
                <polygon points={`${b.x + b.w * 0.58},${b.y + 60} ${b.x + b.w * 0.78},${b.y + 30} ${b.x + b.w * 0.78},${b.y + b.h}`} fill={s.bg} opacity={0.35} />
                {Array.from({length: Math.min(5, Math.max(1, Math.floor((b.h - 130) / 70))) * 2}, (_, j) => <rect key={j} x={b.x + 16 + (j % 2) * 44} y={b.y + 110 + Math.floor(j / 2) * 70} width={20} height={26} fill={s.bg} opacity={0.8} />)}
              </g>
            ))}
            <rect x={0} y={500} width={1080} height={920} fill={s.bg} opacity={0.12} />
          </g>
        ) : (
          <g>
            {tris.map((b, i) => (
              <polygon key={i} points={`${b.x},${b.y + b.h} ${b.x + b.w / 2},${b.y} ${b.x + b.w},${b.y + b.h}`} fill={i % 3 === 0 ? s.accent : s.ink} opacity={0.55 + b.o * 0.4} />
            ))}
            <g transform={`translate(540 ${950 + c.bob}) rotate(${Math.sin(c.f * 0.05) * 7}) scale(1.18)`}>
              <polygon points="0,-260 95,-60 60,190 -60,190 -95,-60" fill={s.accent} stroke={s.ink} strokeWidth={sw(s)} />
              <polygon points="0,-260 95,-60 0,20" fill={s.bg} opacity={0.75} />
              <polygon points="-60,190 60,190 0,240" fill={s.ink} />
              <polygon points="-72,90 -170,230 -60,200" fill={s.ink} opacity={0.85} />
              <polygon points="72,90 170,230 60,200" fill={s.ink} opacity={0.85} />
              <circle r={34} fill={s.bg} />
            </g>
          </g>
        )}
        <text x={540} y={1520} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">{s.variant === 'city' ? 'segi sedikit · warna datar' : 'poligon kasar · tekstur buram'}</text>
      </g>
    );
  },
  product: ({s, c}) => (
    <g>
      <ellipse cx={540} cy={1280} rx={340} ry={52} fill={s.ink} opacity={0.18} />
      <ellipse cx={540} cy={1252} rx={300} ry={44} fill={s.accent} opacity={0.25} />
      <g transform={`translate(540 ${940 + c.bob * 0.5}) rotate(${-10 + c.t * 20})`}>
        <rect x={-130} y={-260} width={260} height={520} rx={46} fill={s.ink} stroke={s.accent} strokeWidth={sw(s) + 3} />
        <rect x={-130} y={-260} width={260} height={150} rx={46} fill={s.accent} />
        <circle cx={0} cy={40} r={72} fill={s.bg} />
        <circle cx={0} cy={40} r={34} fill={s.accent} />
        <rect x={-80} y={170} width={160} height={18} rx={9} fill={s.bg} opacity={0.8} />
        <rect x={-55} y={205} width={110} height={18} rx={9} fill={s.bg} opacity={0.5} />
      </g>
      <ellipse cx={540} cy={1000} rx={430} ry={300} fill="none" stroke={s.accent} strokeWidth={5} strokeDasharray="22 18" strokeDashoffset={-c.f * 2} opacity={0.8} transform="rotate(-8 540 1000)" />
      {s.variant === 'callout' && (
        <g fontFamily="monospace" fontSize={30} fill={s.ink}>
          <line x1={700} y1={800} x2={900} y2={730} stroke={s.ink} strokeWidth={4} /><circle cx={700} cy={800} r={9} fill={s.accent} /><text x={915} y={738}>material</text>
          <line x1={420} y1={1120} x2={190} y2={1200} stroke={s.ink} strokeWidth={4} /><circle cx={420} cy={1120} r={9} fill={s.accent} /><text x={60} y={1260}>bentuk</text>
        </g>
      )}
      <text x={540} y={1520} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">satu objek · berputar pelan</text>
    </g>
  ),
  parallax: ({s, c}) => {
    const off1 = -c.t * 120;
    const off2 = -c.t * 320;
    const off3 = -c.t * 620;
    const terrain = s.variant === 'terrain';
    return (
      <g>
        <circle cx={800 + off1 * 0.3} cy={430} r={85} fill={s.accent} opacity={0.9} />
        <g transform={`translate(${off1} 0)`} opacity={0.45}>
          <path d="M0 980 L180 760 L360 980 L540 740 L720 980 L900 770 L1080 980 L1260 760 L1440 980 L1440 1500 L0 1500 Z" fill={s.ink} />
        </g>
        <g transform={`translate(${off2} 0)`} opacity={0.75}>
          <path d="M0 1150 L220 920 L430 1150 L650 900 L880 1150 L1100 940 L1320 1150 L1320 1520 L0 1520 Z" fill={s.accent} />
        </g>
        {!terrain && (
          <g transform={`translate(${off2} 0)`}>
            {[300, 760, 1180].map((x, i) => (
              <g key={i} transform={`translate(${x} 1120)`}>
                <rect x={-7} y={60} width={14} height={130} fill={s.ink} />
                <rect x={-120} y={-120} width={240} height={170} rx={18} fill={s.bg} stroke={s.ink} strokeWidth={sw(s) + 3} />
                <text x={0} y={-30} textAnchor="middle" fontSize={44} fontWeight={700} fill={i % 2 ? s.accent : s.ink} fontFamily="sans-serif">{['AYO', '3D!', 'CEK'][i]}</text>
              </g>
            ))}
          </g>
        )}
        <g transform={`translate(${off3} 0)`}>
          <path d="M0 1340 Q360 1260 720 1340 T1440 1320 L1440 1540 L0 1540 Z" fill={s.ink} />
          <g transform={`translate(820 ${1130 + c.bob}) rotate(12)`}>
            <Rocket x={0} y={0} k={0.62} s={s} flame={0.8 + Math.sin(c.f * 0.3) * 0.2} />
          </g>
        </g>
        <text x={540} y={1600} textAnchor="middle" fontSize={32} fill={s.ink} fontFamily="monospace">{terrain ? 'jauh dekat beda laju' : 'lapisan geser beda kecepatan'}</text>
      </g>
    );
  },
  casefile: ({s, c}) => (
    <g>
      <polygon points="120,240 620,240 1080,1420 1080,1500 30,1500" fill="#ffffff" opacity={0.07} />
      <g transform="rotate(-2 540 900)">
        <rect x={140} y={420} width={800} height={900} fill={s.ink} stroke={s.accent2} strokeWidth={6} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${220 + (i % 2) * 360} ${520 + Math.floor(i / 2) * 330}) rotate(${i % 2 ? 3 : -3} 130 110)`}>
            <rect x={0} y={0} width={260} height={220} fill={s.bg} opacity={0.92} />
            <rect x={22} y={22} width={216} height={120} fill={i % 2 ? s.accent : s.accent2} opacity={0.75} />
            <rect x={22} y={162} width={150} height={14} fill={s.bg} /><rect x={22} y={186} width={105} height={14} fill={s.bg} opacity={0.7} />
            <circle cx={130} cy={-6} r={15} fill={s.accent} stroke="#fff" strokeWidth={4} />
          </g>
        ))}
        <polyline points="350,514 700,540 470,850 830,880 600,1170" fill="none" stroke={s.accent} strokeWidth={7} />
        <rect x={330} y={1250} width={420} height={54} fill={s.accent} transform="rotate(-4 540 1277)" />
        <text x={540} y={1289} textAnchor="middle" fontSize={34} fontWeight={700} fill="#fff" fontFamily="monospace">BUKTI NO.7</text>
      </g>
      <circle cx={930} cy={360} r={46} fill={s.ink} opacity={0.9} />
      <text x={540} y={1520} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">benang merah · satu berkas cahaya</text>
    </g>
  ),
  citynight: ({s, c}) => {
    const rnd = seeded(s.id);
    const towers = Array.from({length: 9}, (_, i) => ({x: 40 + i * 115, w: 84 + rnd() * 26, h: 380 + rnd() * 560, seed: rnd()}));
    return (
      <g>
        <circle cx={540} cy={700} r={330} fill={s.accent} opacity={0.14} />
        <circle cx={540} cy={700} r={150} fill={s.accent2} opacity={0.2} />
        {towers.map((b, i) => (
          <g key={i}>
            <rect x={b.x} y={1450 - b.h} width={b.w} height={b.h} fill={s.accent} opacity={0.95} />
            {Array.from({length: 16}, (_, j) => {
              const rr = seeded(s.id + i + ':' + j);
              return rr() > 0.45 ? <rect key={j} x={b.x + 12 + (j % 3) * 26} y={1450 - b.h + 24 + Math.floor(j / 3) * 52} width={15} height={20} fill={s.ink} opacity={0.95} /> : null;
            })}
          </g>
        ))}
        <path d="M180 1420 C420 1150 620 880 920 470" fill="none" stroke={s.accent} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - c.draw} />
        <circle cx={920} cy={470} r={20} fill={s.bg} stroke={s.accent} strokeWidth={7} />
        <rect x={0} y={1450} width={1080} height={90} fill={s.ink} />
        <text x={540} y={1600} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">jendela menyala · jejak terang naik</text>
      </g>
    );
  },
  xray: ({s, c}) => (
    <g>
      <g transform={`translate(430 ${960 + c.bob * 0.4}) rotate(4)`}>
        <path d="M0 -430 C120 -300 150 -80 138 180 L118 360 L-118 360 L-138 180 C-150 -80 -120 -300 0 -430 Z" fill={s.bg} stroke={s.ink} strokeWidth={sw(s) + 4} />
        <path d="M0 -430 C120 -300 150 -80 138 180 L118 360 L-118 360 L-138 180 C-150 -80 -120 -300 0 -430 Z" fill="none" stroke={s.accent} strokeWidth={5} strokeDasharray="18 14" transform="translate(16 0)" opacity={0.9} />
        <rect x={-72} y={-40} width={144} height={230} rx={60} fill={s.accent} opacity={0.85} />
        <rect x={-72} y={-40} width={144} height={230} rx={60} fill="none" stroke={s.accent2} strokeWidth={6} />
        <circle cx={0} cy={-240} r={62} fill={s.accent2} opacity={0.9} />
        <rect x={-46} y={230} width={92} height={90} rx={20} fill={s.accent} opacity={0.7} />
        <path d="M-120 180 L-210 260 L-120 330 Z" fill={s.ink} /><path d="M120 180 L210 260 L120 330 Z" fill={s.ink} />
      </g>
      <g fontFamily="monospace" fontSize={31} fill={s.ink}>
        <line x1={560} y1={760} x2={690} y2={700} stroke={s.ink} strokeWidth={4} /><text x={705} y={695}>tangki</text>
        <line x1={520} y1={1050} x2={690} y2={1100} stroke={s.ink} strokeWidth={4} /><text x={705} y={1110}>mesin</text>
        <line x1={430} y1={1240} x2={200} y2={1330} stroke={s.ink} strokeWidth={4} /><text x={60} y={1390}>oksigen</text>
      </g>
      <text x={540} y={1520} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">bodi dibelah · isi bercahaya</text>
    </g>
  ),
  space: ({s, c}) => (
    <g>
      {Array.from({length: 42}, (_, i) => { const r = seeded(s.id + i); return <circle key={i} cx={r() * 1080} cy={280 + r() * 1150} r={2 + r() * 4} fill={s.ink} opacity={0.5 + r() * 0.5} />; })}
      <circle cx={540} cy={950} r={300} fill={s.accent} opacity={0.28} />
      <circle cx={540} cy={950} r={210} fill={s.accent2} />
      <ellipse cx={475} cy={880} rx={105} ry={58} fill="#ffffff" opacity={0.35} transform="rotate(-18 475 880)" />
      <ellipse cx={540} cy={980} rx={430} ry={110} fill="none" stroke={s.ink} strokeWidth={20} opacity={0.85} transform={`rotate(-14 540 980)`} />
      <ellipse cx={540} cy={980} rx={430} ry={110} fill="none" stroke={s.accent} strokeWidth={6} opacity={0.55} transform="rotate(-14 540 980)" />
      <circle cx={800} cy={640 + c.bob * 0.6} r={62} fill={s.accent} stroke={s.ink} strokeWidth={5} />
      <path d={`M250 ${470 + c.bob} l26 58 58 26 -58 26 -26 58 -26 -58 -58 -26 58 -26 Z`} fill={s.ink} />
      <path d={`M880 ${1180 - c.bob} l18 42 42 18 -42 18 -18 42 -18 -42 -42 -18 42 -18 Z`} fill={s.accent} />
      <text x={540} y={1520} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">krom · mutiara · cincin kaca</text>
    </g>
  ),
  replay: ({s, c}) => {
    const ghosts = [0.18, 0.42, 0.66, 0.88].map((u) => {
      const x = lerp(160, 920, u);
      const y = 1250 - Math.sin(u * Math.PI) * 520;
      return {x, y, u};
    });
    return (
      <g>
        <rect x={70} y={330} width={330} height={92} rx={14} fill="none" stroke={s.accent} strokeWidth={5} />
        <text x={235} y={392} textAnchor="middle" fontSize={42} fontWeight={700} fill={s.accent} fontFamily="monospace">{s.text || 'REPLAY'}</text>
        <path d="M160 1250 Q540 620 920 1250" fill="none" stroke={s.accent} strokeWidth={8} strokeDasharray="4 26" strokeLinecap="round" pathLength={1} strokeDashoffset={1 - c.draw} />
        <path d="M160 1350 L920 1350" stroke={s.ink} strokeWidth={6} opacity={0.6} />
        {ghosts.map((g, i) => (
          <g key={i} opacity={0.45 + i * 0.16} transform={`translate(${g.x} ${g.y}) rotate(38) scale(${0.62 + i * 0.1})`}>
            <path d="M0 -110 C40 -60 46 30 40 90 L-40 90 C-46 30 -40 -60 0 -110 Z" fill="none" stroke={s.ink} strokeWidth={9} />
            <circle r={17} fill={s.accent} />
          </g>
        ))}
        <g transform={`translate(920 ${1250 + c.bob * 0.3})`}>
          <circle r={58} fill={s.accent} /><polygon points="-16,-30 34,0 -16,30" fill={s.bg} />
        </g>
        <text x={540} y={1520} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">jalur putus · posisi hantu berkala</text>
      </g>
    );
  },
  liminal: ({s, c}) => (
    <g>
      <rect x={300} y={520} width={480} height={700} fill={s.bg} stroke={s.ink} strokeWidth={sw(s) + 2} />
      <line x1={60} y1={300} x2={300} y2={520} stroke={s.ink} strokeWidth={10} />
      <line x1={1020} y1={300} x2={780} y2={520} stroke={s.ink} strokeWidth={10} />
      <line x1={60} y1={1650} x2={300} y2={1220} stroke={s.ink} strokeWidth={10} />
      <line x1={1020} y1={1650} x2={780} y2={1220} stroke={s.ink} strokeWidth={10} />
      {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={60 + i * 8} y1={1320 + i * 58} x2={1020 - i * 8} y2={1320 + i * 58} stroke={s.ink} strokeWidth={5} opacity={0.55} />)}
      {[0, 1, 2].map((i) => <rect key={i} x={430 + i * 90} y={470 - (i % 2) * 14} width={62} height={22} fill={s.accent2} opacity={0.95} />)}
      <rect x={0} y={300} width={1080} height={120} fill={s.ink} opacity={0.1} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={180 + i * 240} y1={330} x2={180 + i * 240} y2={1520} stroke={s.ink} strokeWidth={4} opacity={0.22} />)}
      <g transform={`translate(540 ${880 + Math.sin(c.f * 0.04) * 3})`}>
        <circle cy={-52} r={22} fill={s.ink} /><line x1={0} y1={-30} x2={0} y2={52} stroke={s.ink} strokeWidth={10} />
        <line x1={0} y1={-8} x2={-34} y2={28} stroke={s.ink} strokeWidth={9} /><line x1={0} y1={-8} x2={34} y2={28} stroke={s.ink} strokeWidth={9} />
        <line x1={0} y1={52} x2={-26} y2={108} stroke={s.ink} strokeWidth={9} /><line x1={0} y1={52} x2={26} y2={108} stroke={s.ink} strokeWidth={9} />
      </g>
      <text x={540} y={1580} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">kosong · terang berlebih · ada yang salah</text>
    </g>
  ),
  process: ({s, c}) => (
    <g>
      <ellipse cx={540} cy={1320} rx={420} ry={60} fill={s.ink} opacity={0.2} />
      <ellipse cx={540} cy={1300} rx={390} ry={52} fill={s.accent} opacity={0.3} />
      <circle cx={540} cy={930} r={330} fill={s.accent} opacity={0.18} />
      <circle cx={540} cy={930} r={330} fill="none" stroke={s.ink} strokeWidth={8} />
      <circle cx={540} cy={930} r={330} fill="none" stroke={s.accent} strokeWidth={3} strokeDasharray="26 20" strokeDashoffset={-c.f * 1.5} />
      <g transform={`translate(540 ${1010 + c.bob * 0.5}) scale(0.85)`}>
        <Rocket x={0} y={0} k={0.9} s={s} flame={0.7} />
      </g>
      <g transform={`translate(880 ${1215 + c.bob * 0.6})`}>
        <circle cy={-95} r={34} fill={s.ink} />
        <path d="M-52 60 L0 -55 L52 60 L36 110 L-36 110 Z" fill={s.accent} stroke={s.ink} strokeWidth={6} />
        <rect x={-62} y={-150} width={124} height={26} rx={13} fill={s.accent2} />
      </g>
      {[0, 1, 2].map((i) => <rect key={i} x={360} y={1390 + i * 44} width={360 - i * 70} height={22} rx={11} fill={i === Math.floor(c.t * 3) % 3 ? s.accent : s.ink} opacity={0.75} />)}
      <text x={540} y={1590} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">bola proses · host di pojok</text>
    </g>
  ),

  // ---- grafik & data ----
  linechart: ({s, c}) => {
    const rnd = seeded(s.id);
    const pts = Array.from({length: 7}, (_, i) => ({x: 170 + i * 125, y: 1180 - rnd() * 480 - i * 26}));
    const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x} ${p.y}`).join(' ');
    return (
      <g>
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={150} y1={560 + i * 170} x2={950} y2={560 + i * 170} stroke={s.ink} strokeWidth={3} opacity={0.25} />)}
        <line x1={150} y1={520} x2={150} y2={1280} stroke={s.ink} strokeWidth={8} />
        <line x1={150} y1={1280} x2={970} y2={1280} stroke={s.ink} strokeWidth={8} />
        {s.variant === 'math' ? (
          <g>
            <path d="M170 1180 Q450 1120 620 820 T920 600" fill="none" stroke={s.accent} strokeWidth={11} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - c.draw} />
            <text x={210} y={560} fontSize={64} fill={s.ink} fontFamily="monospace">y = x2 + 2x</text>
            <text x={660} y={1080} fontSize={52} fill={s.accent} fontFamily="monospace">turunan?</text>
            <circle cx={620} cy={820} r={16} fill={s.bg} stroke={s.accent} strokeWidth={8} />
            <line x1={620} y1={820} x2={620} y2={1280} stroke={s.accent} strokeWidth={4} strokeDasharray="10 12" />
            <line x1={150} y1={820} x2={620} y2={820} stroke={s.accent} strokeWidth={4} strokeDasharray="10 12" />
          </g>
        ) : (
          <g>
            <path d={d} fill="none" stroke={s.accent} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - c.draw} />
            {pts.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={15} fill={s.bg} stroke={s.accent2} strokeWidth={8} opacity={clamp01(c.t * 1.6 - i * 0.16)} />)}
            <text x={700} y={560} fontSize={96} fontWeight={800} fill={s.accent} fontFamily="sans-serif">{s.text || '+128%'}</text>
            <text x={170} y={1360} fontSize={32} fill={s.ink} fontFamily="monospace">garis menggambar dirinya sendiri</text>
          </g>
        )}
      </g>
    );
  },
  barchart: ({s, c}) => {
    const rnd = seeded(s.id);
    const bars = Array.from({length: 5}, (_, i) => 240 + rnd() * 520);
    const ext = s.variant === 'extruded';
    return (
      <g>
        <text x={540} y={620} textAnchor="middle" fontSize={230} fontWeight={800} fill={s.ink} opacity={0.13} fontFamily="sans-serif">{s.text || '2026'}</text>
        <line x1={130} y1={1290} x2={970} y2={1290} stroke={s.ink} strokeWidth={8} />
        {bars.map((h, i) => {
          const grow = clamp01(c.t * 1.5 - i * 0.14);
          const bh = h * grow;
          const x = 190 + i * 150;
          const col = i === 2 ? s.accent : s.ink;
          return (
            <g key={i}>
              {ext ? (
                <g>
                  <polygon points={`${x},${1290 - bh} ${x + 34},${1290 - bh - 30} ${x + 124},${1290 - bh - 30} ${x + 90},${1290 - bh}`} fill={col} opacity={0.65} />
                  <polygon points={`${x + 90},${1290 - bh} ${x + 124},${1290 - bh - 30} ${x + 124},${1290 - 30} ${x + 90},${1290}`} fill={col} opacity={0.45} />
                  <rect x={x} y={1290 - bh} width={90} height={bh} fill={col} />
                </g>
              ) : (
                <rect x={x} y={1290 - bh} width={90} height={bh} rx={10} fill={col} opacity={0.92} />
              )}
              <text x={x + 45} y={1350} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">{['A', 'B', 'C', 'D', 'E'][i]}</text>
            </g>
          );
        })}
        <text x={540} y={1520} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">{ext ? 'batang diekstrusi · kamera melayang' : 'batang saling menyalip seiring waktu'}</text>
      </g>
    );
  },
  maproute: ({s, c}) => (
    <g>
      <path d="M-40 620 Q240 480 480 600 T1120 560 L1120 900 Q760 1020 420 920 T-40 980 Z" fill={s.ink} opacity={0.18} />
      <path d="M-40 1080 Q320 960 640 1080 T1120 1040 L1120 1520 L-40 1520 Z" fill={s.accent} opacity={0.16} />
      {Array.from({length: 7}, (_, i) => <line key={i} x1={120 + i * 140} y1={380} x2={60 + i * 140} y2={1520} stroke={s.ink} strokeWidth={3} opacity={0.18} />)}
      <path d="M180 1240 C380 900 560 1180 720 880 C790 750 850 700 930 640" fill="none" stroke={s.accent} strokeWidth={11} strokeLinecap="round" strokeDasharray="1 1" pathLength={1} strokeDashoffset={1 - c.draw} />
      <g transform="translate(180 1240)"><circle r={30 + Math.sin(c.f * 0.12) * 6} fill="none" stroke={s.accent} strokeWidth={6} /><circle r={15} fill={s.accent} /></g>
      <g transform="translate(930 640)"><path d="M0 44 C-52 -8 -52 -78 0 -78 C52 -78 52 -8 0 44 Z" fill={s.accent2} stroke={s.ink} strokeWidth={5} /><circle cy={-38} r={19} fill={s.bg} /></g>
      <rect x={620} y={1330} width={380} height={92} rx={20} fill={s.bg} stroke={s.ink} strokeWidth={6} />
      <text x={810} y={1392} textAnchor="middle" fontSize={44} fontWeight={700} fill={s.ink} fontFamily="monospace">{s.text || 'ETA 12:40'}</text>
      <text x={540} y={1580} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">rute bercahaya · pin muncul saat tiba</text>
    </g>
  ),
  timeline: ({s, c}) => (
    <g>
      <line x1={100} y1={950} x2={1000} y2={950} stroke={s.ink} strokeWidth={9} strokeLinecap="round" />
      <line x1={100} y1={950} x2={100 + 900 * c.t} y2={950} stroke={s.accent} strokeWidth={13} strokeLinecap="round" />
      {['1932', '1952', '1972', '1992', '2012'].map((yr, i) => {
        const x = 190 + i * 180;
        const on = c.t >= i / 4 - 0.05;
        const up = i % 2 === 0;
        return (
          <g key={yr} opacity={on ? 1 : 0.35}>
            <line x1={x} y1={950} x2={x} y2={up ? 760 : 1140} stroke={s.ink} strokeWidth={5} />
            <circle cx={x} cy={950} r={on ? 27 + Math.sin(c.f * 0.15 + i) * 3 : 20} fill={on ? s.accent : s.bg} stroke={s.ink} strokeWidth={6} />
            <rect x={x - 78} y={up ? 590 : 1150} width={156} height={150} rx={16} fill={s.bg} stroke={s.ink} strokeWidth={5} />
            <text x={x} y={(up ? 590 : 1150) + 96} textAnchor="middle" fontSize={40} fontWeight={700} fill={s.ink} fontFamily="monospace">{yr}</text>
          </g>
        );
      })}
      <text x={540} y={1520} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">kejadian muncul satu per satu</text>
    </g>
  ),
  fan: ({s, c}) => {
    const rnd = seeded(s.id);
    const O = {x: 540, y: 1310};
    const lines = Array.from({length: 30}, () => {
      const lx = 540 + ((rnd() + rnd() + rnd()) - 1.5) * 310;
      const peak = 1010 - rnd() * 330;
      return {lx, cy: peak * 2 - O.y, cx: (O.x + lx) / 2 + (rnd() - 0.5) * 60, o: 0.3 + rnd() * 0.5, d: rnd() * 0.3};
    });
    return (
      <g>
        {lines.map((l, i) => {
          const pr = clamp01(c.t * 3 - i * 0.02 - l.d * 0.3);
          return (
            <g key={i}>
              <path d={`M${O.x} ${O.y} Q${l.cx} ${l.cy} ${l.lx} ${O.y}`} fill="none" stroke={i % 5 ? s.accent : s.accent2} strokeWidth={5} opacity={l.o} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - pr} strokeLinecap="round" />
              <circle cx={l.lx} cy={O.y} r={9 * pr} fill={s.accent2} opacity={0.9} />
            </g>
          );
        })}
        <path d="M180 1310 Q540 950 900 1310 Z" fill={s.accent} fillOpacity={0.16} stroke={s.accent} strokeWidth={8} strokeLinejoin="round" />
        <line x1={120} y1={1310} x2={960} y2={1310} stroke={s.ink} strokeWidth={4} opacity={0.55} />
        <circle cx={O.x} cy={O.y} r={17} fill={s.accent2} stroke={s.bg} strokeWidth={5} />
        <rect x={640} y={1392} width={330} height={86} rx={18} fill={s.bg} stroke={s.ink} strokeWidth={5} />
        <text x={805} y={1450} textAnchor="middle" fontSize={42} fontWeight={700} fill={s.ink} fontFamily="monospace">peluangnya?</text>
        <text x={540} y={1552} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">ribuan jalur · menumpuk jadi distribusi</text>
      </g>
    );
  },
  bignum: ({s, c}) => {
    const val = Math.round(92 * c.t);
    return (
      <g>
        {Array.from({length: 60}, (_, i) => {
          const rnd = seeded(s.id + i);
          return <circle key={i} cx={150 + (i % 10) * 86 + rnd() * 22} cy={520 + Math.floor(i / 10) * 96 + rnd() * 22} r={13} fill={i % 3 ? s.ink : s.accent} opacity={0.4} />;
        })}
        <text x={540} y={1160} textAnchor="middle" fontSize={300} fontWeight={800} fill={s.accent} stroke={s.ink} strokeWidth={sw(s)} fontFamily="sans-serif">{val}%</text>
        <text x={540} y={1290} textAnchor="middle" fontSize={46} fontWeight={700} fill={s.ink} fontFamily="sans-serif">dari total semuanya</text>
        <text x={540} y={1520} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">satu angka · skala terasa fisik</text>
      </g>
    );
  },
  versus: ({s, c}) => {
    const a = clamp01(c.t * 2.2);
    const b = clamp01(c.t * 2.2 - 0.25);
    return (
      <g>
        <polygon points={`${-560 * (1 - a)},300 ${540},300 ${540 - 560 * (1 - a)},1600 ${-560 * (1 - a)},1600`} fill={s.accent} transform="translate(0 0)" opacity={0.95} />
        <polygon points={`${1080 + 560 * (1 - b)},300 540,300 ${540 + 560 * (1 - b)},1600 ${1080 + 560 * (1 - b)},1600`} fill={s.ink} opacity={0.95} />
        <text x={270} y={1000} textAnchor="middle" fontSize={130} fontWeight={800} fill={s.bg} fontFamily="sans-serif">A</text>
        <text x={810} y={1000} textAnchor="middle" fontSize={130} fontWeight={800} fill={s.bg} fontFamily="sans-serif">B</text>
        <circle cx={540} cy={950} r={118} fill={s.bg} stroke={s.ink} strokeWidth={8} />
        <text x={540} y={992} textAnchor="middle" fontSize={72} fontWeight={800} fill={s.ink} fontFamily="sans-serif">VS</text>
        <text x={540} y={1580} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">satu metrik · satu waktu</text>
      </g>
    );
  },

  // ---- datar & stiker ----
  bauhaus: ({s, c}) => {
    const snap = Math.floor(c.f / 18) % 2;
    return (
      <g>
        {[0, 1, 2, 3].map((i) => <line key={i} x1={150} y1={560 + i * 220} x2={930} y2={560 + i * 220} stroke={s.ink} strokeWidth={4} opacity={0.3} />)}
        {[0, 1, 2, 3].map((i) => <line key={i} x1={150 + i * 260} y1={460} x2={150 + i * 260} y2={1340} stroke={s.ink} strokeWidth={4} opacity={0.3} />)}
        <circle cx={700 + (snap ? 26 : 0)} cy={700} r={190} fill={s.accent} />
        <polygon points={`360,1080 620,660 880,1080`} fill={s.accent2} transform={`translate(${snap ? -18 : 0} 0)`} />
        <rect x={170} y={560} width={210} height={210} fill={s.ink} />
        <rect x={170} y={1120} width={640} height={42} fill={s.accent} />
        <rect x={170} y={1200} width={640} height={42} fill={s.accent2} />
        {Array.from({length: 8}, (_, i) => <circle key={i} cx={220 + i * 92} cy={1470} r={24} fill={i < Math.floor(c.t * 8) ? s.accent : s.bg} stroke={s.ink} strokeWidth={5} />)}
        <text x={540} y={1580} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">primer · grid ketat · ikut beat</text>
      </g>
    );
  },
  explainer: ({s, c}) => (
    <g transform={`translate(0 ${c.bob * 0.4})`}>
      <path d="M0 1180 Q270 1000 540 1140 T1080 1100 L1080 1520 L0 1520 Z" fill={s.accent2} opacity={0.8} />
      <circle cx={830} cy={520} r={95} fill={s.accent} stroke={s.ink} strokeWidth={sw(s) + 3} />
      <g transform={`translate(420 ${980}) scale(1 ${(1 + Math.sin(c.f * 0.22) * 0.035).toFixed(3)})`}>
        <circle r={230} fill={s.bg} stroke={s.ink} strokeWidth={sw(s) + 8} />
        <circle cx={-70} cy={-40} r={26} fill={s.ink} /><circle cx={80} cy={-40} r={26} fill={s.ink} />
        <path d="M-80 60 Q5 140 90 55" fill="none" stroke={s.ink} strokeWidth={14} strokeLinecap="round" />
        <circle cx={-140} cy={35} r={30} fill={s.accent} opacity={0.75} /><circle cx={150} cy={35} r={30} fill={s.accent} opacity={0.75} />
      </g>
      <g transform="translate(760 760)">
        <rect x={-190} y={-110} width={380} height={180} rx={36} fill={s.bg} stroke={s.ink} strokeWidth={sw(s) + 4} />
        <polygon points="-40,70 20,160 90,70" fill={s.bg} stroke={s.ink} strokeWidth={10} strokeLinejoin="round" />
        <text x={0} y={8} textAnchor="middle" fontSize={62} fontWeight={800} fill={s.ink} fontFamily="sans-serif">{s.text || 'Halo!'}</text>
      </g>
      <text x={540} y={1580} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">outline tebal · wajah di subjek</text>
    </g>
  ),
  flatblocks: ({s, c}) => (
    <g>
      <circle cx={800} cy={520} r={130} fill={s.accent} />
      <rect x={150} y={1020} width={780} height={90} fill={s.accent2} />
      <rect x={240} y={760} width={240} height={260} fill={s.ink} />
      <polygon points="620,1020 800,680 980,1020" fill={s.accent} />
      <circle cx={380} cy={640 + c.bob * 0.5} r={95} fill={s.accent2} />
      <rect x={640} y={560 + c.bob * 0.3} width={170} height={170} fill={s.ink} transform="rotate(14 725 645)" />
      <text x={540} y={1520} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">warna solid · tanpa outline</text>
    </g>
  ),
  iso: ({s, c}) => {
    const pixel = s.variant === 'pixel';
    const bobY = Math.round(c.bob * 0.6 / 6) * 6;
    return (
      <g transform={`translate(0 ${bobY})`}>
        <polygon points="540,760 990,1010 540,1260 90,1010" fill={s.accent} stroke={s.ink} strokeWidth={sw(s)} />
        <polygon points="90,1010 540,1260 540,1420 90,1170" fill={s.ink} opacity={0.75} />
        <polygon points="990,1010 540,1260 540,1420 990,1170" fill={s.ink} opacity={0.5} />
        <Cube x={380} y={880} sz={95} a={s.bg} b={s.accent} cc={s.accent2} line={s.ink} />
        <Cube x={580} y={960} sz={72} a={s.accent2} b={s.ink} cc={s.bg} line={s.ink} />
        <Cube x={480} y={790} sz={58} a={s.accent} b={s.accent2} cc={s.bg} line={s.ink} />
        {pixel && (
          <g fill={s.ink}>
            {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={300 + i * 52} y={1085 - (i % 2) * 26} width={38} height={38} opacity={0.85} />)}
          </g>
        )}
        <g transform="translate(790 880)"><circle r={52} fill={s.accent2} /><rect x={-8} y={44} width={16} height={70} fill={s.ink} /></g>
        <text x={540} y={1560} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">{pixel ? 'pulau blok melayang · snap piksel' : 'proyeksi 30° · tanpa titik hilang'}</text>
      </g>
    );
  },
  morph: ({s, c}) => {
    const rx = 150 + Math.sin(c.t * Math.PI * 2) * 55;
    const ry = 150 - Math.sin(c.t * Math.PI * 2) * 35;
    return (
      <g>
        {[0, 1, 2, 3].map((i) => (
          <ellipse key={i} cx={280 + i * 55} cy={980 - i * 46} rx={rx - i * 22} ry={ry - i * 18} fill="none" stroke={s.accent} strokeWidth={6} opacity={0.45 + i * 0.15} transform={`rotate(${-18 + i * 9} ${280 + i * 55} ${980 - i * 46})`} />
        ))}
        <ellipse cx={560} cy={930 + c.bob * 0.5} rx={rx} ry={ry} fill={s.ink} stroke={s.accent} strokeWidth={10} transform={`rotate(${-10 + Math.sin(c.f * 0.08) * 9} 560 930)`} />
        <circle cx={560} cy={930 + c.bob * 0.5} r={34} fill={s.bg} />
        <text x={540} y={1370} textAnchor="middle" fontSize={44} fontWeight={700} fill={s.ink} fontFamily="sans-serif">ide → jadi</text>
        <text x={540} y={1520} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">jejak keadaan di antaranya</text>
      </g>
    );
  },
  sticker: ({s, c}) => (
    <g>
      {Array.from({length: 40}, (_, i) => { const r = seeded(s.id + i); return <circle key={i} cx={80 + r() * 920} cy={380 + r() * 1080} r={5} fill={s.ink} opacity={0.35} />; })}
      <g transform={`translate(350 ${760 + c.bob * 0.4}) rotate(-8)`}>
        <polygon points="0,-170 48,-58 166,-52 72,22 98,136 0,68 -98,136 -72,22 -166,-52 -48,-58" fill={s.accent} stroke="#ffffff" strokeWidth={26} strokeLinejoin="round" style={{paintOrder: 'stroke'}} />
        <text x={0} y={18} textAnchor="middle" fontSize={52} fontWeight={800} fill="#ffffff" fontFamily="sans-serif">1</text>
      </g>
      <g transform={`translate(760 ${1080 - c.bob * 0.3}) rotate(10)`}>
        <circle r={120} fill={s.accent2} stroke="#ffffff" strokeWidth={26} style={{paintOrder: 'stroke'}} />
        <text x={0} y={18} textAnchor="middle" fontSize={52} fontWeight={800} fill="#ffffff" fontFamily="sans-serif">2</text>
      </g>
      <g transform="translate(300 1220) rotate(-5)">
        <rect x={-170} y={-80} width={340} height={160} rx={28} fill={s.ink} stroke="#ffffff" strokeWidth={22} style={{paintOrder: 'stroke'}} />
        <rect x={-120} y={-30} width={240} height={18} rx={9} fill={s.bg} opacity={0.85} />
        <rect x={-120} y={12} width={170} height={18} rx={9} fill={s.bg} opacity={0.6} />
      </g>
      <path d="M470 820 Q620 950 690 1010" fill="none" stroke={s.ink} strokeWidth={8} strokeDasharray="14 14" />
      <polygon points="690,1010 640,990 672,950" fill={s.ink} />
      <text x={540} y={1520} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">potongan · border putih tebal</text>
    </g>
  ),
  stickman: ({s, c}) => {
    const leg = Math.sin(c.f * 0.32) * 55;
    const arm = Math.sin(c.f * 0.32 + Math.PI) * 48;
    return (
      <g>
        <circle cx={820} cy={500} r={85} fill={s.accent} stroke={s.ink} strokeWidth={sw(s) + 3} />
        <path d="M0 1120 L540 900 L1080 1120 L1080 1520 L0 1520 Z" fill={s.accent} opacity={0.45} />
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={540} y1={900} x2={i * 270} y2={1520} stroke={s.ink} strokeWidth={5} opacity={0.5} />)}
        {[0, 1, 2].map((i) => <line key={i} x1={0} y1={1030 + i * 150} x2={1080} y2={1030 + i * 150} stroke={s.ink} strokeWidth={4} opacity={0.3} />)}
        <ellipse cx={500} cy={1410} rx={170} ry={28} fill={s.ink} opacity={0.25} />
        <g transform={`translate(500 ${1140 + c.bob * 0.4})`} stroke={s.ink} strokeWidth={17} strokeLinecap="round" fill="none">
          <circle cy={-190} r={56} fill={s.bg} strokeWidth={15} />
          <line x1={0} y1={-130} x2={0} y2={30} />
          <line x1={0} y1={-80} x2={-105 + arm * 0.4} y2={20 + arm} />
          <line x1={0} y1={-80} x2={105 - arm * 0.4} y2={20 - arm} />
          <line x1={0} y1={30} x2={-70 + leg} y2={190} />
          <line x1={0} y1={30} x2={70 - leg} y2={190} />
        </g>
        <text x={540} y={1590} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">cepat · tanpa wajah · lucu</text>
      </g>
    );
  },
  toolcards: ({s, c}) => (
    <g>
      {[0, 1, 2].map((i) => {
        const slide = clamp01(c.t * 1.6 - i * 0.22);
        const x = 240 + (1 - slide) * (i % 2 ? 420 : -420);
        return (
          <g key={i} transform={`translate(${x} ${560 + i * 220}) rotate(${i % 2 ? 2 : -2})`}>
            <rect x={14} y={16} width={600} height={165} rx={22} fill={s.ink} />
            <rect x={0} y={0} width={600} height={165} rx={22} fill={s.bg} stroke={s.ink} strokeWidth={sw(s) + 3} />
            <circle cx={82} cy={82} r={46} fill={i === 1 ? s.accent : s.accent2} />
            <text x={82} y={100} textAnchor="middle" fontSize={48} fontWeight={800} fill={s.bg} fontFamily="sans-serif">{i + 1}</text>
            <rect x={160} y={48} width={330} height={24} rx={12} fill={s.ink} opacity={0.8} />
            <rect x={160} y={92} width={240} height={24} rx={12} fill={s.ink} opacity={0.45} />
          </g>
        );
      })}
      <rect x={180} y={1300} width={720} height={30} rx={15} fill={s.bg} stroke={s.ink} strokeWidth={6} />
      <rect x={180} y={1300} width={720 * c.t} height={30} rx={15} fill={s.accent} />
      <g transform="translate(885 1245)">
        <rect x={-58} y={-70} width={116} height={96} rx={22} fill={s.bg} stroke={s.ink} strokeWidth={7} />
        <circle cx={-24} cy={-24} r={11} fill={s.accent} /><circle cx={24} cy={-24} r={11} fill={s.accent} />
        <line x1={0} y1={-70} x2={0} y2={-112} stroke={s.ink} strokeWidth={8} /><circle cy={-126} r={13} fill={s.accent} />
        <path d="M-38 38 Q0 62 38 38" fill="none" stroke={s.ink} strokeWidth={8} strokeLinecap="round" />
      </g>
      <text x={540} y={1520} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">kartu bernomor · karaoke jalan</text>
    </g>
  ),
  bigtext: ({s, c}) => (
    <g>
      <polygon points="540,470 620,760 930,760 680,950 770,1250 540,1060 310,1250 400,950 150,760 460,760" fill={s.accent} transform={`rotate(${Math.sin(c.f * 0.06) * 4} 540 860)`} />
      <text x={540} y={880} textAnchor="middle" fontSize={150} fontWeight={900} fill={s.ink} stroke="#ffffff" strokeWidth={22} style={{paintOrder: 'stroke'}} fontFamily="sans-serif" transform={`rotate(${Math.sin(c.f * 0.1) * 2} 540 860)`}>{s.text?.split(' ')[0] || 'HA!'}</text>
      <text x={540} y={1060} textAnchor="middle" fontSize={120} fontWeight={900} fill={s.accent2} stroke="#ffffff" strokeWidth={20} style={{paintOrder: 'stroke'}} fontFamily="sans-serif">{s.text?.split(' ')[1] || 'WOW!'}</text>
      <g transform={`translate(820 ${1210 + c.bob}) rotate(14)`}>
        <rect x={-130} y={-62} width={260} height={124} rx={30} fill={s.ink} stroke="#fff" strokeWidth={16} style={{paintOrder: 'stroke'}} />
        <text x={0} y={16} textAnchor="middle" fontSize={52} fontWeight={800} fill={s.bg} fontFamily="sans-serif">BOOM!</text>
      </g>
      <text x={540} y={1520} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">caption adalah kontennya</text>
    </g>
  ),

  // ---- permainan & retro ----
  crt: ({s, c}) => {
    const rnd = seeded(s.id);
    const cols = Array.from({length: 9}, () => ({x: 90 + rnd() * 900, chars: Array.from({length: 22}, () => '01<>/#'.charAt(Math.floor(rnd() * 6))).join(' '), sp: 0.6 + rnd()}));
    return (
      <g>
        {cols.map((col, i) => (
          <text key={i} x={col.x} y={300 + ((c.f * col.sp * 6 + i * 190) % 1250)} fontSize={34} fill={s.accent} opacity={0.5} fontFamily="monospace">{col.chars}</text>
        ))}
        <rect x={150} y={520} width={780} height={820} rx={90} fill={s.bg} stroke={s.accent} strokeWidth={10} />
        <rect x={220} y={590} width={640} height={680} rx={60} fill="none" stroke={s.accent2} strokeWidth={5} opacity={0.8} />
        {Array.from({length: 12}, (_, r) => (
          <text key={r} x={300} y={690 + r * 52} fontSize={38} fill={s.ink} fontFamily="monospace">
            {Array.from({length: 16}, (_, i2) => (Math.sin(r * 3.1 + i2 * 1.7) > 0.1 ? '#' : '.')).join('')}
          </text>
        ))}
        <circle cx={540} cy={1430} r={26} fill="none" stroke={s.accent} strokeWidth={7} />
        <text x={540} y={1590} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">hujan digital · glow fosfor</text>
      </g>
    );
  },
  voxel: ({s, c}) => (
    <g>
      {Array.from({length: 5}, (_, ry) => Array.from({length: 4}, (_, rx) => {
        const h = 1 + ((rx * 2 + ry * 3) % 3);
        return <Cube key={`${rx}-${ry}`} x={270 + rx * 162} y={620 + ry * 168 - h * 22} sz={102} a={rx % 2 ? s.accent : s.accent2} b={s.ink} cc={s.bg} line={s.ink} />;
      }))}
      <rect x={90} y={380} width={430} height={86} rx={18} fill={s.bg} stroke={s.ink} strokeWidth={6} />
      <rect x={116} y={410} width={260} height={26} rx={13} fill={s.accent} />
      <text x={650} y={442} fontSize={44} fontWeight={800} fill={s.ink} fontFamily="monospace">{s.text || 'SKOR 1200'}</text>
      <g transform={`translate(900 ${1260 + c.bob * 0.4})`}>
        <rect x={-70} y={-110} width={140} height={220} rx={24} fill={s.accent} stroke={s.ink} strokeWidth={7} />
        <circle cy={-30} r={12} fill={s.bg} /><circle cx={-30} cy={-30} r={12} fill={s.bg} />
      </g>
      <text x={540} y={1520} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">kubus bloky · HUD outlined tebal</text>
    </g>
  ),
  brick: ({s, c}) => (
    <g transform={`translate(0 ${c.bob * 0.3})`}>
      <rect x={120} y={1180} width={840} height={220} rx={20} fill={s.ink} />
      {Array.from({length: 7}, (_, i) => <circle key={i} cx={210 + i * 110} cy={1245} r={30} fill={s.bg} opacity={0.3} />)}
      {[[250, 940, s.accent, 340], [600, 940, s.accent2, 340], [420, 760, s.accent, 260]].map(([x, y, col, w], i) => (
        <g key={i}>
          <rect x={x as number} y={y as number} width={w as number} height={150} rx={18} fill={col as string} stroke={s.bg} strokeWidth={5} />
          {Array.from({length: Math.floor((w as number) / 110)}, (_, j) => <circle key={j} cx={(x as number) + 55 + j * 110} cy={(y as number) - 22} r={34} fill={col as string} stroke={s.bg} strokeWidth={5} />)}
        </g>
      ))}
      <text x={540} y={1540} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">bata berkancing · plastik glossy</text>
    </g>
  ),
  chrome: ({s, c}) => (
    <g>
      <defs>
        <linearGradient id="chromeG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" /><stop offset="0.35" stopColor={s.accent2} /><stop offset="0.55" stopColor="#111111" /><stop offset="0.75" stopColor={s.accent} /><stop offset="1" stopColor="#dfe6ee" />
        </linearGradient>
      </defs>
      <path d="M300 1240 L60 1540 M430 1240 L340 1540 M650 1240 L740 1540 M780 1240 L1020 1540 M540 1240 L540 1540" stroke={s.accent2} strokeWidth={6} opacity={0.8} />
      <line x1={60} y1={1240} x2={1020} y2={1240} stroke={s.accent2} strokeWidth={6} opacity={0.8} />
      {Array.from({length: 5}, (_, i) => <line key={i} x1={60} y1={1292 + ((i * 52 + (c.f * 2) % 52))} x2={1020} y2={1292 + ((i * 52 + (c.f * 2) % 52))} stroke={s.accent2} strokeWidth={5} opacity={0.7} />)}
      <path d="M240 980 C240 700 400 560 560 560 C760 560 850 720 830 900 C815 1060 680 1130 530 1110 C360 1090 240 1060 240 980 Z" fill="url(#chromeG)" stroke={s.ink} strokeWidth={6} />
      <path d={`M180 ${520 + c.bob} l14 40 40 14 -40 14 -14 40 -14 -40 -40 -14 40 -14 Z`} fill={s.accent} />
      <path d={`M880 ${700 - c.bob} l12 34 34 12 -34 12 -12 34 -12 -34 -34 -12 34 -12 Z`} fill="#ffffff" />
      <g transform="translate(790 420)">
        <rect width={250} height={170} rx={16} fill={s.bg} stroke={s.ink} strokeWidth={6} />
        <rect width={250} height={44} rx={16} fill={s.accent2} />
        <circle cx={28} cy={22} r={10} fill={s.accent} /><circle cx={62} cy={22} r={10} fill={s.bg} />
        <text x={125} y={112} textAnchor="middle" fontSize={34} fontWeight={800} fill={s.ink} fontFamily="monospace">{s.text || 'Y2K'}</text>
      </g>
      <text x={540} y={1620} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">krom cair · hijau asam · sparkle</text>
    </g>
  ),
  avatar: ({s, c}) => (
    <g>
      {Array.from({length: 18}, (_, i) => <rect key={i} x={70 + (i % 3) * 330} y={420 + Math.floor(i / 3) * 180} width={280} height={140} rx={28} fill={i % 5 ? s.ink : s.accent} opacity={0.16} />)}
      <ellipse cx={540} cy={1400} rx={330} ry={48} fill={s.ink} opacity={0.2} />
      <g transform={`translate(540 ${980 + c.bob * 0.6})`}>
        <rect x={-215} y={55} width={430} height={330} rx={90} fill={s.accent2} stroke={s.ink} strokeWidth={sw(s) + 4} />
        <rect x={-300} y={120} width={105} height={250} rx={52} fill={s.accent2} stroke={s.ink} strokeWidth={sw(s) + 3} transform={`rotate(${10 + Math.sin(c.f * 0.14) * 8} -250 140)`} />
        <rect x={195} y={120} width={105} height={250} rx={52} fill={s.accent2} stroke={s.ink} strokeWidth={sw(s) + 3} transform={`rotate(${-10 - Math.sin(c.f * 0.14) * 8} 250 140)`} />
        <rect x={-190} y={-330} width={380} height={380} rx={110} fill={s.accent} stroke={s.ink} strokeWidth={sw(s) + 4} />
        <circle cx={-70} cy={-130} r={26} fill={s.ink} /><circle cx={70} cy={-130} r={26} fill={s.ink} />
        <path d="M-60 -30 Q0 26 62 -30" fill="none" stroke={s.ink} strokeWidth={13} strokeLinecap="round" />
        <rect x={-150} y={95} width={300} height={26} rx={13} fill={s.accent} opacity={0.85} />
      </g>
      <rect x={320} y={1440} width={440} height={58} rx={29} fill="none" stroke={s.accent} strokeWidth={9} />
      <text x={540} y={1600} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">blok bulat lembut · wajah titik</text>
    </g>
  ),
  synthwave: ({s, c}) => (
    <g>
      <defs>
        <linearGradient id="sunG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={s.accent2} /><stop offset="0.55" stopColor={s.accent} /><stop offset="1" stopColor={s.ink} />
        </linearGradient>
      </defs>
      <circle cx={540} cy={760} r={290} fill="url(#sunG)" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={230} y={820 + i * 52} width={620} height={16 + i * 6} fill={s.bg} />)}
      <polygon points="0,1280 260,1080 480,1280 700,1060 1080,1280 1080,1520 0,1520" fill={s.ink} />
      <path d="M540 1420 L0 1520 M540 1420 L1080 1520 M540 1420 L270 1520 M540 1420 L810 1520" stroke={s.accent2} strokeWidth={6} />
      {Array.from({length: 6}, (_, i) => <line key={i} x1={0} y1={1440 + ((i * 26 + (c.f * 1.6) % 26))} x2={1080} y2={1440 + ((i * 26 + (c.f * 1.6) % 26))} stroke={s.accent2} strokeWidth={5} opacity={0.85} />)}
      <text x={540} y={1620} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">matahari garis · grid neon · noise tape</text>
    </g>
  ),

  // ---- ui & tipografi ----
  kinetic: ({s, c}) => {
    const words = (s.text || 'FAKTA ANEH NYATA').split(' ');
    const quote = s.variant === 'quote';
    return (
      <g>
        {words.map((w, i) => {
          const on = clamp01(c.t * 2.1 - i * 0.28);
          const y = quote ? 620 + i * 172 : 700 + i * 210;
          return (
            <g key={i} opacity={on} transform={`translate(${(1 - on) * (i % 2 ? 260 : -260)} 0)`}>
              <text x={540} y={y} textAnchor="middle" fontSize={quote ? 118 : 148} fontWeight={900} fill={i === 1 ? s.accent : s.ink} fontFamily="sans-serif" letterSpacing={2}>{w}</text>
            </g>
          );
        })}
        {quote && (
          <g transform="translate(180 1420)">
            <rect width={720} height={92} fill={s.accent} />
            <text x={36} y={62} fontSize={42} fontWeight={700} fill={s.bg} fontFamily="sans-serif">— Nama, Peran</text>
          </g>
        )}
        <text x={540} y={1560} textAnchor="middle" fontSize={32} fill={s.ink} fontFamily="monospace" opacity={0.75}>kata masuk satu-satu ngikut suara</text>
      </g>
    );
  },
  hud: ({s, c}) => (
    <g>
      {[[90, 360, 0], [990, 360, 90], [990, 1440, 180], [90, 1440, 270]].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`} stroke={s.accent} strokeWidth={9} fill="none">
          <path d="M0 110 L0 0 L110 0" />
        </g>
      ))}
      <g transform="translate(540 950)">
        <circle r={300} fill="none" stroke={s.accent} strokeWidth={4} strokeDasharray="16 18" />
        <circle r={205} fill="none" stroke={s.accent2} strokeWidth={4} opacity={0.7} />
        <g transform={`rotate(${c.f * 1.6})`}><path d="M0 0 L300 -52 L300 52 Z" fill={s.accent} opacity={0.22} /></g>
        <g transform={`scale(${1 + Math.sin(c.f * 0.06) * 0.03})`}>
          <polygon points="0,-215 78,-40 58,190 -58,190 -78,-40" fill="none" stroke={s.ink} strokeWidth={7} />
          <circle r={30} fill="none" stroke={s.accent} strokeWidth={6} />
          <line x1={0} y1={-215} x2={0} y2={190} stroke={s.accent} strokeWidth={3} opacity={0.7} />
        </g>
      </g>
      {Array.from({length: 5}, (_, i) => (
        <g key={i} transform={`translate(700 ${560 + i * 78})`}>
          <rect width={260} height={26} rx={13} fill={s.ink} opacity={0.25} />
          <rect width={260 * clamp01(c.t * 1.4 - i * 0.18)} height={26} rx={13} fill={s.accent} />
        </g>
      ))}
      <text x={120} y={560} fontSize={40} fontWeight={700} fill={s.accent} fontFamily="monospace">LOCK-01</text>
      <text x={540} y={1560} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">wireframe neon · radar menyapu</text>
    </g>
  ),
  glass: ({s, c}) => (
    <g>
      <defs><filter id="softBig" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="55" /></filter></defs>
      <g filter="url(#softBig)">
        <circle cx={340 + Math.sin(c.f * 0.03) * 40} cy={760} r={260} fill={s.accent} opacity={0.85} />
        <circle cx={760} cy={1120 + Math.cos(c.f * 0.025) * 40} r={290} fill={s.accent2} opacity={0.8} />
        <circle cx={620} cy={600} r={170} fill={s.ink} opacity={0.55} />
      </g>
      <g transform={`translate(540 ${980 + c.bob * 0.4})`}>
        <rect x={-340} y={-250} width={680} height={500} rx={44} fill="#ffffff" opacity={0.2} stroke="#ffffff" strokeWidth={4} />
        <rect x={-260} y={-150} width={420} height={34} rx={17} fill="#ffffff" opacity={0.9} />
        <rect x={-260} y={-70} width={300} height={34} rx={17} fill="#ffffff" opacity={0.65} />
        <rect x={-260} y={10} width={360} height={34} rx={17} fill="#ffffff" opacity={0.45} />
        <rect x={-260} y={120} width={180} height={64} rx={32} fill={s.accent} />
        <text x={-170} y={164} textAnchor="middle" fontSize={36} fontWeight={700} fill="#ffffff" fontFamily="sans-serif">MULAI</text>
      </g>
      <text x={540} y={1580} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">kartu kaca · cahaya aurora blur</text>
    </g>
  ),
  audio: ({s, c}) => (
    <g>
      {Array.from({length: 48}, (_, i) => {
        const a = (i / 48) * Math.PI * 2;
        const len = 70 + Math.abs(Math.sin(c.f * 0.16 + i * 0.55)) * 170;
        const x1 = 540 + Math.cos(a) * 215;
        const y1 = 950 + Math.sin(a) * 215;
        const x2 = 540 + Math.cos(a) * (215 + len);
        const y2 = 950 + Math.sin(a) * (215 + len);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={i % 6 ? s.accent : s.accent2} strokeWidth={11} strokeLinecap="round" />;
      })}
      <circle cx={540} cy={950} r={150} fill={s.accent2} stroke={s.ink} strokeWidth={7} />
      <text x={540} y={975} textAnchor="middle" fontSize={58} fontWeight={800} fill={s.bg} fontFamily="sans-serif">♪</text>
      <polyline points={Array.from({length: 25}, (_, i) => `${90 + i * 38},${1420 + Math.sin(c.f * 0.2 + i * 0.9) * 34}`).join(' ')} fill="none" stroke={s.accent} strokeWidth={7} strokeLinejoin="round" />
      <polyline points={Array.from({length: 25}, (_, i) => `${90 + i * 38},${1420 - Math.sin(c.f * 0.2 + i * 0.9) * 34}`).join(' ')} fill="none" stroke={s.accent2} strokeWidth={5} opacity={0.6} strokeLinejoin="round" />
      <text x={540} y={1580} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">spektrum radial · ikut bass</text>
    </g>
  ),
  glitch: ({s, c}) => {
    const step = Math.floor(c.f / 6);
    const jx = Math.sin(step * 12.9898) * 26;
    const jy = Math.cos(step * 7.233) * 12;
    const word = s.text?.split(' ')[0] || 'GLITCH';
    return (
      <g>
        <text x={540 + jx} y={930} textAnchor="middle" fontSize={190} fontWeight={900} fill={s.accent} opacity={0.85} fontFamily="sans-serif">{word}</text>
        <text x={540 - jx} y={950 + jy} textAnchor="middle" fontSize={190} fontWeight={900} fill={s.accent2} opacity={0.85} fontFamily="sans-serif">{word}</text>
        <text x={540} y={940} textAnchor="middle" fontSize={190} fontWeight={900} fill={s.ink} fontFamily="sans-serif">{word}</text>
        {[0, 1, 2, 3].map((i) => {
          const y = 760 + i * 110 + Math.sin(step * 3 + i * 7) * 22;
          return <rect key={i} x={120 + Math.sin(step + i * 4) * 90} y={y} width={840} height={26} fill={i % 2 ? s.accent : s.accent2} opacity={0.75} />;
        })}
        <text x={540} y={1330} textAnchor="middle" fontSize={52} fontWeight={700} fill={s.ink} fontFamily="monospace">RGB SPLIT</text>
        <text x={540} y={1520} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">potongan keras · korupsi blok</text>
      </g>
    );
  },
  particles: ({s, c}) => (
    <g>
      <g filter="url(#softP)" opacity={0.55}>
        {Array.from({length: 70}, (_, i) => {
          const a = i * 0.42 + c.f * 0.008;
          const r = 18 + i * 1.95;
          return <circle key={i} cx={540 + Math.cos(a) * r} cy={960 + Math.sin(a) * r * 0.82} r={13} fill={i % 3 ? s.accent : s.accent2} />;
        })}
      </g>
      <defs><filter id="softP" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="9" /></filter></defs>
      {Array.from({length: 190}, (_, i) => {
        const a = i * 0.42 + c.f * 0.008;
        const r = 18 + i * 1.95;
        return <circle key={i} cx={540 + Math.cos(a) * r} cy={960 + Math.sin(a) * r * 0.82} r={4 + (i % 5)} fill={i % 3 ? s.ink : s.accent2} opacity={0.95} />;
      })}
      <circle cx={540} cy={960} r={22} fill={s.bg} stroke={s.accent} strokeWidth={7} />
      <text x={540} y={1580} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">titik aditif · ekor spiral · bloom</text>
    </g>
  ),
  liquid: ({s, c}) => {
    const blob = (cx: number, cy: number, r: number, ph: number) => {
      const P = Array.from({length: 18}, (_, i) => {
        const a = (i / 18) * Math.PI * 2;
        const rr = r * (1 + Math.sin(c.f * 0.07 + ph + i * 1.3) * 0.16);
        return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr] as const;
      });
      const mid = (a: readonly number[], b: readonly number[]) => `${((a[0] + b[0]) / 2).toFixed(1)},${((a[1] + b[1]) / 2).toFixed(1)}`;
      let d = `M${mid(P[17], P[0])}`;
      for (let i = 0; i < 18; i++) d += ` Q${P[i][0].toFixed(1)},${P[i][1].toFixed(1)} ${mid(P[i], P[(i + 1) % 18])}`;
      return d + ' Z';
    };
    return (
      <g>
        <defs>
          <linearGradient id="liqG" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={s.accent} /><stop offset="0.55" stopColor={s.accent2} /><stop offset="1" stopColor={s.ink} />
          </linearGradient>
        </defs>
        <path d={blob(430, 900, 260, 0)} fill="url(#liqG)" opacity={0.95} />
        <path d={blob(770, 1130, 170, 2.2)} fill="url(#liqG)" opacity={0.8} />
        <path d={blob(720, 620, 105, 4.1)} fill={s.accent2} opacity={0.75} />
        <path d={`M60 ${1330 + Math.sin(c.f * 0.06) * 16} Q330 ${1220 + Math.cos(c.f * 0.05) * 20} 600 1320 T1040 1300`} fill="none" stroke={s.accent} strokeWidth={18} strokeLinecap="round" opacity={0.85} />
        <ellipse cx={380} cy={800} rx={84} ry={30} fill="#ffffff" opacity={0.16} transform="rotate(-24 380 800)" />
        <text x={540} y={1540} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">blob iridescent · gradien lambat</text>
      </g>
    );
  },
  logo: ({s, c}) => (
    <g>
      <defs>
        <linearGradient id="sweepG" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" /><stop offset="0.5" stopColor="#ffffff" stopOpacity="0.75" /><stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx={540} cy={920} r={300} fill="none" stroke={s.accent} strokeWidth={8} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - c.draw} transform={`rotate(${-90 + c.t * 24} 540 920)`} />
      <polygon points="540,720 760,920 540,1120 320,920" fill="none" stroke={s.ink} strokeWidth={16} strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp01(c.t * 1.4)} />
      <circle cx={540} cy={920} r={62} fill={s.accent} />
      <rect x={-260 + c.t * 1600} y={600} width={300} height={640} fill="url(#sweepG)" opacity={0.8} transform="skewX(-14)" />
      <rect x={340} y={1340} width={400 * c.draw} height={14} fill={s.accent} />
      <text x={540} y={1440} textAnchor="middle" fontSize={64} fontWeight={800} fill={s.ink} fontFamily="sans-serif" letterSpacing={6}>{s.text || 'LOGO'}</text>
      <text x={540} y={1580} textAnchor="middle" fontSize={32} fill={s.ink} fontFamily="monospace" opacity={0.8}>keluar dari gelap · sapuan cahaya</text>
    </g>
  ),
  dashboard: ({s, c}) => (
    <g>
      <ellipse cx={540} cy={1370} rx={400} ry={44} fill={s.ink} opacity={0.15} />
      <circle cx={190} cy={680} r={170} fill={s.accent2} opacity={0.16} />
      <circle cx={910} cy={1180} r={210} fill={s.accent} opacity={0.13} />
      <circle cx={880} cy={560} r={90} fill={s.accent2} opacity={0.12} />
      <g transform={`translate(540 ${960 + c.bob * 0.5}) rotate(${Math.sin(c.f * 0.05) * 2.5})`}>
        <rect x={-390} y={-320} width={780} height={640} rx={36} fill="#ffffff" stroke={s.accent2} strokeWidth={7} />
        <rect x={-390} y={-320} width={780} height={96} rx={36} fill={s.accent} />
        <circle cx={-320} cy={-272} r={20} fill="#ffffff" /><circle cx={-262} cy={-272} r={20} fill="#ffffff" opacity={0.7} />
        <text x={-200} y={-258} fontSize={40} fontWeight={700} fill="#ffffff" fontFamily="sans-serif">Dasbor</text>
        <polyline points="-300,180 -180,90 -60,130 60,20 180,60 300,-60" fill="none" stroke={s.accent} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - c.draw} />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${-300 + i * 210} -170)`}>
            <rect width={180} height={92} rx={18} fill={s.bg} stroke={s.accent2} strokeWidth={4} />
            <text x={18} y={62} fontSize={40} fontWeight={800} fill={s.ink} fontFamily="monospace">{[128, 64, 92][i]}%</text>
          </g>
        ))}
        <rect x={-300} y={230} width={190} height={58} rx={29} fill={s.accent2} />
        <text x={-205} y={270} textAnchor="middle" fontSize={32} fontWeight={700} fill="#ffffff" fontFamily="sans-serif">Mulai</text>
      </g>
      <g transform={`translate(${620 + Math.sin(c.f * 0.09) * 30} ${1280 + Math.cos(c.f * 0.07) * 18})`}>
        <polygon points="0,0 0,74 26,52 44,92 66,82 48,44 84,44" fill={s.ink} stroke="#ffffff" strokeWidth={5} />
      </g>
      <text x={540} y={1580} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">kartu melayang · chart naik · kursor hidup</text>
    </g>
  ),

  // ---- piksel & ascii ----
  pixelgrid: ({s, c}) => {
    const map = [
      '......XX......',
      '.....XXXX.....',
      '.....XWWX.....',
      '.....XWWX.....',
      '....XXXXXX....',
      '....XAAAAX....',
      '....XAAAAX....',
      '...XXXXXXXX...',
      '..XX......XX..',
      '.XXX......XXX.',
      '.XX........XX.',
      '.....XXXX.....',
      '....XAAAAX....',
      '....XAAAAX....',
      '.....XXXX.....',
    ];
    const step = Math.round(Math.sin(c.f * 0.14)) * 7;
    return (
      <g transform={`translate(540 ${1010 + step})`}>
        {map.map((row, ry) => row.split('').map((ch, rx) => {
          if (ch === '.') return <rect key={`${rx}-${ry}`} x={-420 + rx * 60} y={-450 + ry * 60} width={56} height={56} fill="none" stroke={s.ink} strokeWidth={2} opacity={0.2} />;
          const col = ch === 'X' ? s.ink : ch === 'A' ? s.accent : s.bg;
          return <rect key={`${rx}-${ry}`} x={-420 + rx * 60} y={-450 + ry * 60} width={56} height={56} fill={col} />;
        }))}
      </g>
    );
  },
  ascii: ({s, c}) => {
    const chars = ' .:-=+*#%@';
    const rows = Array.from({length: 34}, (_, ry) => {
      let line = '';
      for (let rx = 0; rx < 46; rx++) {
        const dx = (rx - 23) / 13;
        const dy = (ry - 15) / 13;
        const d = Math.sqrt(dx * dx + dy * dy);
        const body = d < 0.72 ? 0.95 : d < 1.05 ? 0.5 : 0.1;
        const wave = 0.12 * Math.sin(rx * 0.7 + c.f * 0.12);
        const v = Math.max(0.03, Math.min(1, body + wave));
        line += chars.charAt(Math.floor(v * (chars.length - 1)));
      }
      return line;
    });
    return (
      <g fontFamily="monospace">
        {rows.map((line, i) => <text key={i} x={80} y={440 + i * 36} fontSize={33} fill={i % 5 ? s.accent : s.ink}>{line}</text>)}
        <text x={540} y={1680} textAnchor="middle" fontSize={32} fill={s.ink}>gambar dari terang karakter</text>
      </g>
    );
  },
  codesplit: ({s, c}) => {
    const code = ['const roket = buatRoket()', 'roket.isiBahanBakar(0.9)', 'luncur(roket, 7.8)', '// berhasil lepas landas!'];
    return (
      <g>
        <rect x={70} y={350} width={940} height={560} rx={28} fill={s.accent} opacity={0.9} />
        <g transform={`translate(540 ${650 + c.bob * 0.7}) scale(0.9)`}><Rocket x={0} y={0} s={{...s, ink: s.bg, bg: s.accent}} flame={0.9} /></g>
        <text x={120} y={460} fontSize={36} fontWeight={700} fill={s.bg} fontFamily="monospace">HASIL</text>
        <rect x={70} y={960} width={940} height={470} rx={28} fill="#12141f" stroke={s.accent2} strokeWidth={4} />
        <circle cx={125} cy={1015} r={14} fill={s.accent} /><circle cx={172} cy={1015} r={14} fill={s.accent2} /><circle cx={219} cy={1015} r={14} fill={s.bg} opacity={0.7} />
        {code.map((ln, i) => {
          const chars = Math.floor(clamp01(c.t * 1.5 - i * 0.3) * ln.length);
          return <text key={i} x={125} y={1100 + i * 72} fontSize={38} fill={i === 3 ? s.accent : s.accent2} fontFamily="monospace">{ln.slice(0, chars)}{i === code.length - 1 && c.t > 0.92 ? '▌' : ''}</text>;
        })}
        <g transform={`translate(905 ${1310 + c.bob * 0.5})`}>
          <circle r={52} fill={s.accent} stroke={s.bg} strokeWidth={6} />
          <circle cx={-16} cy={-8} r={8} fill={s.bg} /><circle cx={16} cy={-8} r={8} fill={s.bg} />
          <path d="M-18 18 Q0 32 18 18" fill="none" stroke={s.bg} strokeWidth={6} strokeLinecap="round" />
        </g>
      </g>
    );
  },
  dotgrid: ({s, c}) => (
    <g transform={`translate(0 ${c.bob * 0.2})`}>
      {Array.from({length: 15}, (_, ry) => Array.from({length: 19}, (_, rx) => {
        const dx = (rx - 9) / 6.5;
        const dy = (ry - 7) / 5.6;
        const d = Math.sqrt(dx * dx + dy * dy);
        const body = d < 0.62 ? 1 : d < 0.95 ? 0.45 : 0.12;
        const pulse = 0.12 * Math.sin(c.f * 0.12 + rx * 0.6 + ry * 0.4);
        const r = 3 + body * 15 + pulse * 4;
        return <circle key={`${rx}-${ry}`} cx={120 + rx * 47} cy={470 + ry * 66} r={Math.max(2.5, r)} fill={d < 0.62 ? s.accent : d < 0.95 ? s.ink : s.accent2} opacity={0.35 + body * 0.6} />;
      }))}
      <text x={540} y={1500} textAnchor="middle" fontSize={34} fill={s.ink} fontFamily="monospace">terang dipeta ke ukuran titik</text>
    </g>
  ),
  turntable: ({s, c}) => {
    const sq = Math.cos(c.f * 0.055);
    const steps = Math.floor(c.t * 8);
    return (
      <g>
        <ellipse cx={540} cy={1230} rx={380} ry={54} fill={s.ink} opacity={0.2} />
        <ellipse cx={540} cy={1205} rx={340} ry={46} fill={s.accent} opacity={0.35} />
        <g transform={`translate(540 ${960 + c.bob * 0.4}) scale(${0.35 + Math.abs(sq) * 0.65} 1)`}>
          <Rocket x={0} y={0} k={1.15} s={s} flame={0.55} />
        </g>
        <g>
          {Array.from({length: 8}, (_, i) => <rect key={i} x={250 + i * 74} y={1360} width={56} height={56} fill={i < steps ? s.accent : 'none'} stroke={s.ink} strokeWidth={5} />)}
        </g>
        <rect x={250} y={1460} width={580} height={64} rx={14} fill={s.ink} />
        <text x={540} y={1504} textAnchor="middle" fontSize={36} fill={s.bg} fontFamily="monospace">{s.text || '7,8 km/dtk'}</text>
      </g>
    );
  },
};

export const renderScene = (s: StyleSpec, c: SceneCtx) => {
  const C = SCENES[s.scene] ?? SCENES.flatblocks;
  return <C s={s} c={c} />;
};
