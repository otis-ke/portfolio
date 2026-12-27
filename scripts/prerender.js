// Runs after `react-scripts build`. Writes the finished page into build/index.html
// so Google and link previews can read it without running JavaScript.
process.env.NODE_ENV = 'production';
const fs = require('fs');
const path = require('path');
const { homepage } = require('../package.json');

const root = path.join(__dirname, '..');
const bundle = path.join(root, 'node_modules/.cache/prerender.js');
require('esbuild').buildSync({
  stdin: {
    contents: "import React from 'react'; import { renderToString } from 'react-dom/server'; import App from './src/App'; export default renderToString(<App />);",
    resolveDir: root,
    loader: 'jsx',
  },
  bundle: true,
  platform: 'node',
  outfile: bundle,
  loader: { '.js': 'jsx', '.css': 'empty' },
  define: {
    'process.env.NODE_ENV': '"production"',
    'process.env.PUBLIC_URL': JSON.stringify(new URL(homepage).pathname.replace(/\/$/, '')),
  },
});

const file = path.join(root, 'build/index.html');
const page = fs.readFileSync(file, 'utf8');
const empty = '<div id="root"></div>';
if (!page.includes(empty)) throw new Error('build/index.html has no empty root to fill');
fs.writeFileSync(file, page.replace(empty, () => `<div id="root">${require(bundle).default}</div>`));
console.log('Prerendered build/index.html');
