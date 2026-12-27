import {Config} from '@remotion/cli/config';
Config.setVideoImageFormat('jpeg');

// Renderer GL. Mac/Windows: "angle" (default Remotion). Linux tanpa GPU
// (VPS / headless) wajib "swangle", kalau tidak three.js gagal bikin WebGL context
// ("Error creating WebGL context"). Override manual: REMOTION_GL=angle|swangle|angle-egl|egl|vulkan
type Gl = 'angle' | 'swangle' | 'angle-egl' | 'egl' | 'vulkan';
Config.setChromiumOpenGlRenderer(
  (process.env.REMOTION_GL ?? (process.platform === 'linux' ? 'swangle' : 'angle')) as Gl,
);
