import { createRequire } from 'module';

const g = globalThis as typeof globalThis & { require?: NodeRequire };
if (typeof g.require === 'undefined') {
  g.require = createRequire(import.meta.url);
}
