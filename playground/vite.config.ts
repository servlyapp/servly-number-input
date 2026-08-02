import { defineConfig } from 'vite';
import path from 'node:path';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const packageRoot = path.resolve(__dirname, '..');
const numberInputSource = path.resolve(packageRoot, 'src');
const appNodeModules = path.resolve(__dirname, 'node_modules');
const packageJson = JSON.parse(readFileSync(path.resolve(packageRoot, 'package.json'), 'utf8')) as { version: string };

export default defineConfig({
  define: {
    __SERVLY_VERSION__: JSON.stringify(packageJson.version),
  },
  resolve: {
    dedupe: ['react', 'react-dom'],
    alias: [
      {
        find: /^react$/,
        replacement: path.resolve(appNodeModules, 'react/index.js'),
      },
      {
        find: /^react\/jsx-runtime$/,
        replacement: path.resolve(appNodeModules, 'react/jsx-runtime.js'),
      },
      {
        find: /^react\/jsx-dev-runtime$/,
        replacement: path.resolve(appNodeModules, 'react/jsx-dev-runtime.js'),
      },
      {
        find: /^react-dom$/,
        replacement: path.resolve(appNodeModules, 'react-dom/index.js'),
      },
      {
        find: /^react-dom\/client$/,
        replacement: path.resolve(appNodeModules, 'react-dom/client.js'),
      },
      {
        find: '@servlyui/number-input/styles.css',
        replacement: path.resolve(numberInputSource, 'styles.css'),
      },
      {
        find: '@servlyui/number-input/haptics',
        replacement: path.resolve(numberInputSource, 'haptics.ts'),
      },
      {
        find: '@servlyui/number-input',
        replacement: path.resolve(numberInputSource, 'index.ts'),
      },
    ],
  },
  server: {
    fs: {
      allow: [packageRoot],
    },
  },
});
