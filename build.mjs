import { cp, mkdir, rm } from 'node:fs/promises';
import { build, context } from 'esbuild';

const development = process.argv.includes('--dev');
const preview = process.argv.includes('--preview');
const options = {
  entryPoints: ['src/main.jsx'],
  outdir: 'dist',
  bundle: true,
  jsx: 'automatic',
  target: ['es2022', 'safari16'],
  define: { 'process.env.NODE_ENV': JSON.stringify(development ? 'development' : 'production') },
  minify: !development,
};

if (!preview) {
  await rm('dist', { recursive: true, force: true });
  await mkdir('dist', { recursive: true });
  await cp('public', 'dist', { recursive: true });
}

if (development || preview) {
  const ctx = await context(preview ? {} : options);
  if (development) await ctx.watch();
  const port = Number(process.env.MAKEKARSA_PORT || 4173);
  await ctx.serve({ servedir: 'dist', host: '127.0.0.1', port });
  console.log('Local: http://127.0.0.1:' + port + '/');
} else {
  await build(options);
}
