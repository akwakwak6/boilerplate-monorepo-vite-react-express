import { build } from 'esbuild';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Minimal alias plugin to resolve `@shared` to the monorepo shared/src
const sharedAliasPlugin = {
  name: 'alias-shared',
  setup(build) {
    const SHARED_PREFIX = '@shared';
    const SHARED_DIR = path.resolve(__dirname, '../shared');
    const filter = /^@shared(\/.*)?$/;
    build.onResolve({ filter }, (args) => {
      const suffix = args.path === SHARED_PREFIX ? '/index.ts' : args.path.slice(SHARED_PREFIX.length);
      const resolved = path.join(SHARED_DIR, suffix);
      return { path: resolved };
    });
  },
};

await build({
  entryPoints: [path.resolve(__dirname, 'src/index.ts')],
  outfile: path.resolve(__dirname, '../dist/server/index.cjs'),
  bundle: true,
  minify: true,
  platform: 'node',
  format: 'cjs',
  target: ['node20'],
  sourcemap: false,
  treeShaking: true,
  plugins: [sharedAliasPlugin],
});

console.log('Bundled server -> dist/server/index.cjs');
