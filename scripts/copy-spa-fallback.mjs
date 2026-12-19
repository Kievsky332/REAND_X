import { copyFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDirectory = dirname(fileURLToPath(import.meta.url));

await copyFile(
  resolve(scriptDirectory, '../dist/index.html'),
  resolve(scriptDirectory, '../dist/404.html'),
);
