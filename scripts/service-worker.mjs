import {readFile,readdir,writeFile} from 'node:fs/promises';
const assets=(await readdir('dist/assets')).sort();
// Hash filenames and include a timestamp so data-only builds are refreshed too.
const cache=`elementra-${Date.now()}`;
const shell=['./','./index.html','./atom.svg','./manifest.webmanifest','./icon-192.png','./icon-512.png','./elements.json',...assets.filter(f=>f.endsWith('.css')||f.startsWith('index-')).map(f=>`./assets/${f}`)];
const template=await readFile(new URL('./sw.template.js',import.meta.url),'utf8');
await writeFile('dist/sw.js',`const CACHE=${JSON.stringify(cache)};\nconst SHELL=${JSON.stringify(shell)};\n${template}`);
