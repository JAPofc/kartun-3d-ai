// Semua komposisi gaya ini. Video baru: tambah satu baris <Composition> di sini.
import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {K1Emu, K1_FRAMES} from './cartoon/K1Emu';
import {K2Bug, K2_FRAMES} from './cartoon/K2Bug';
import {K3Napoleon, K3_FRAMES} from './cartoon/K3Napoleon';
import {setLook, LOOKS} from './cartoon/lib/grade';
import {PaperScene, PAPER_LOOKS, PAPER_FRAMES} from './paper/PaperScene';
import {StyleScene, STYLE_FRAMES} from './styles/StyleScene';
import {STYLE_GALLERY_IDS} from './styles/spec';

// Pratinjau gaya: K1 dengan satu preset warna (LOOK-<id>). Tidak mengubah K1/K2/K3.
const lookK1 = (id: string) => () => { setLook(id); return <K1Emu />; };

const Root = () => (
  <>
    {PAPER_LOOKS.map((id) => (
      <Composition key={`paper-${id}`} id={`PAPER-${id}`} component={() => <PaperScene look={id} />} width={1080} height={1920} fps={30} durationInFrames={PAPER_FRAMES} />
    ))}
    {Object.keys(LOOKS).map((id) => (
      <Composition key={id} id={`LOOK-${id}`} component={lookK1(id)} width={1080} height={1920} fps={30} durationInFrames={K1_FRAMES} />
    ))}
    {STYLE_GALLERY_IDS.map((id) => (
      <Composition key={`style-${id}`} id={`STYLE-${id}`} component={() => <StyleScene look={id} />} width={1080} height={1920} fps={30} durationInFrames={STYLE_FRAMES} />
    ))}
    <Composition id="K1" component={K1Emu} width={1080} height={1920} fps={30} durationInFrames={K1_FRAMES} />
    <Composition id="K2" component={K2Bug} width={1080} height={1920} fps={30} durationInFrames={K2_FRAMES} />
    <Composition id="K3" component={K3Napoleon} width={1080} height={1920} fps={30} durationInFrames={K3_FRAMES} />
  </>
);
registerRoot(Root);
