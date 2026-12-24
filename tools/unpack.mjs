import { brotliDecompressSync } from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const archive = join(process.cwd(), 'source-pack.tar.br');
const temporaryTar = join(tmpdir(), 'solstice-source-pack.tar');
try {
  writeFileSync(temporaryTar, brotliDecompressSync(readFileSync(archive)));
  execFileSync(process.platform === 'win32' ? 'tar.exe' : 'tar', ['-xf', temporaryTar, '-C', process.cwd()], { stdio: 'inherit' });
} finally {
  try { unlinkSync(temporaryTar); } catch { /* temporary file already removed */ }
}
