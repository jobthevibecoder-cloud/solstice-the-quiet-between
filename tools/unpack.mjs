import { brotliDecompressSync } from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const root = process.cwd();
const archive = join(root, 'source-pack.tar.br');
const partDirectory = join(root, 'source-pack');
const parts = existsSync(partDirectory)
  ? readdirSync(partDirectory).filter((name) => /^part-\d{2}\.txt$/.test(name)).sort()
  : [];

// GitHub's UTF-8 contents endpoint stores the compressed source as numbered text
// pieces. Local workspaces may instead use the single base64 payload.
let encoded = '';
if (parts.length > 0) {
  if (parts.length !== 9) {
    throw new Error(`Expected 9 source archive pieces, found ${parts.length}.`);
  }
  encoded = parts.map((name) => readFileSync(join(partDirectory, name), 'utf8').trim()).join('');
} else {
  const encodedPath = join(root, 'source-pack.tar.br.b64');
  if (!existsSync(encodedPath)) {
    throw new Error('The compressed source archive and its base64 parts are missing.');
  }
  encoded = readFileSync(encodedPath, 'utf8').replace(/\s+/g, '');
}

if (!/^[A-Za-z0-9+/]+={0,2}$/.test(encoded) || encoded.length % 4 !== 0) {
  throw new Error('The compressed source archive is not valid base64.');
}
const archiveBytes = Buffer.from(encoded, 'base64');
if (archiveBytes.length !== 19331) {
  throw new Error(`Unexpected compressed archive size: ${archiveBytes.length} bytes.`);
}
mkdirSync(root, { recursive: true });
writeFileSync(archive, archiveBytes);

const temporaryTar = join(tmpdir(), 'solstice-source-pack.tar');
try {
  const tarBytes = brotliDecompressSync(readFileSync(archive));
  writeFileSync(temporaryTar, tarBytes);
  execFileSync(process.platform === 'win32' ? 'tar.exe' : 'tar', ['-xf', temporaryTar, '-C', root], { stdio: 'inherit' });
} finally {
  try { unlinkSync(temporaryTar); } catch { /* already removed */ }
}

/*
 * Keep generated TypeScript compatible with the current DOM type definitions.
 * The bundled source is still plain TypeScript; this is a build-time typing shim
 * for the two PlayCanvas ESM scripts and the generic typed-array DOM signature.
 */
const gameSourcePath = join(root, 'src', 'game.ts');
if (existsSync(gameSourcePath)) {
  const gameSource = readFileSync(gameSourcePath, 'utf8');
  const oldImageDataCall = 'new ImageData(data, size, size)';
  const typedImageDataCall = 'new ImageData(data as unknown as ImageDataArray, size, size)';
  if (gameSource.includes(oldImageDataCall)) {
    writeFileSync(gameSourcePath, gameSource.replace(oldImageDataCall, typedImageDataCall));
  }
}
const declarationsPath = join(root, 'src', 'playcanvas-scripts.d.ts');
writeFileSync(declarationsPath, `declare module 'playcanvas/scripts/esm/camera-frame.mjs' {
  export const CameraFrame: any;
}

declare module 'playcanvas/scripts/esm/planar-renderer.mjs' {
  export const PlanarRenderer: any;
}
`);
