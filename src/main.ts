import * as pc from 'playcanvas';
import { SolsticeGame } from './game';
import { GameUI } from './ui';
import './style.css';

async function boot(): Promise<void> {
  const canvas = document.querySelector<HTMLCanvasElement>('#game-canvas');
  if (!canvas) throw new Error('The game canvas is missing.');
  const ui = new GameUI();

  let device: pc.GraphicsDevice;
  try {
    // Prefer WebGPU, with PlayCanvas' WebGL 2 fallback for broader device support.
    device = await pc.createGraphicsDevice(canvas, {
      deviceTypes: [pc.DEVICETYPE_WEBGPU],
      antialias: true,
      powerPreference: 'high-performance'
    });
  } catch (webgpuError) {
    console.info('WebGPU setup unavailable; using WebGL 2.', webgpuError);
    device = await pc.createGraphicsDevice(canvas, {
      deviceTypes: [pc.DEVICETYPE_WEBGL2],
      antialias: true,
      powerPreference: 'low-power'
    });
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
  // Keep a reference on the window for lightweight manual inspection during development.
  (window as Window & { __solstice?: SolsticeGame }).__solstice = game;
  app.start();
  ui.bootComplete();
}

boot().catch((error: unknown) => {
  console.error('Solstice could not start:', error);
  const bootScreen = document.querySelector<HTMLElement>('#boot-screen');
  if (bootScreen) {
    bootScreen.innerHTML = '<div class="boot-error"><b>The tide is taking its time.</b><span>This browser could not start the 3D scene. Try a current version of Chrome, Edge, Firefox or Safari with hardware acceleration enabled.</span></div>';
  }
});
