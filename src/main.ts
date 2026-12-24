import * as pc from 'playcanvas';
import { SolsticeGame } from './game';
import { GameUI } from './ui';
import './style.css';

async function boot(): Promise<void> {
  const canvas = document.querySelector<HTMLCanvasElement>('#game-canvas');
  if (!canvas) throw new Error('The game canvas is missing.');
  const ui = new GameUI();

  // WebGL 2 is the compatibility baseline for phones, tablets and desktop browsers.
  // WebGPU remains available as an explicit opt-in for modern browsers while it
  // matures across platforms: append ?renderer=webgpu to the URL to try it.
  const wantsWebGPU = new URLSearchParams(window.location.search).get('renderer') === 'webgpu';
  const deviceTypes = wantsWebGPU
    ? [pc.DEVICETYPE_WEBGPU, pc.DEVICETYPE_WEBGL2]
    : [pc.DEVICETYPE_WEBGL2];

  let device: pc.GraphicsDevice;
  try {
    device = await pc.createGraphicsDevice(canvas, {
      deviceTypes,
      antialias: true,
      powerPreference: 'low-power'
    });
  } catch (graphicsError) {
    console.error('Graphics device setup failed:', graphicsError);
    throw new Error('This browser could not create a WebGL 2 graphics device. Check hardware acceleration and update the browser.');
  }

  // Pixel ratio is capped to protect GPU memory and thermals on mobile devices.
  const isSmallScreen = window.matchMedia('(max-width: 760px)').matches;
  device.maxPixelRatio = Math.min(window.devicePixelRatio || 1, isSmallScreen ? 1.15 : 1.5);

  const options = new pc.AppOptions();
  options.graphicsDevice = device;
  options.componentSystems = [
    pc.RenderComponentSystem,
    pc.CameraComponentSystem,
    pc.LightComponentSystem
  ];

  const app = new pc.AppBase(canvas);
  await app.init(options);
  app.setCanvasFillMode(pc.FILLMODE_FILL_WINDOW);
  app.setCanvasResolution(pc.RESOLUTION_AUTO);
  window.addEventListener('resize', () => app.resizeCanvas(), { passive: true });

  const game = new SolsticeGame(app, ui);
  (window as Window & { __solstice?: SolsticeGame }).__solstice = game;
  app.start();
  ui.bootComplete();
}

boot().catch((error: unknown) => {
  console.error('Solstice could not start:', error);
  const bootScreen = document.querySelector<HTMLElement>('#boot-screen');
  if (bootScreen) {
    bootScreen.classList.remove('is-hidden');
    bootScreen.innerHTML = '<div class="boot-error"><b>The tide is taking its time.</b><span>This browser could not start the 3D scene. Try a current version of Chrome, Edge, Firefox or Safari with hardware acceleration enabled.</span></div>';
  }
});
