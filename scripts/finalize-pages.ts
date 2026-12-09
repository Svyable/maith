import { existsSync, readFileSync, readdirSync, writeFileSync, rmSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

const dist = 'dist';
const root = join(dist, 'index.html');
const base = '/maith/';
if (!existsSync(root)) throw new Error('Missing Pages build');
function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}
// The duplicate comparison is not a search destination.
for (const file of walk(dist).filter(path => path.endsWith('.html'))) {
  const html = readFileSync(file, 'utf8')
    .replace(/<link\s+[^>]*rel=["']sitemap["'][^>]*>\s*/gi, '');
  if (!/<meta\s+name="robots"\s+content="noindex, nofollow"\s*\/?\s*>/i.test(html)) {
    throw new Error('Missing comparison noindex: ' + file);
  }
  const assets = [...html.matchAll(/(?:src|href)="(\/[^"]*\.(?:js|css|ico))"/g)].map(match => match[1]);
  if (!assets.some(url => url.startsWith(base + 'assets/') && url.endsWith('.js'))) {
    throw new Error('Missing project-prefixed JS: ' + file);
  }
  for (const url of assets) {
    if (!url.startsWith(base) || !existsSync(join(dist, url.slice(base.length)))) {
      throw new Error('Broken Pages asset: ' + file + ' → ' + url);
    }
  }
  writeFileSync(file, html);
}
rmSync(join(dist, 'sitemap.xml'), { force: true });
rmSync(join(dist, 'llms.txt'), { force: true });
// Allow crawlers to see noindex; a blanket robots disallow would hide it.
writeFileSync(join(dist, 'robots.txt'), 'User-agent: *\nDisallow:\n');
copyFileSync(root, join(dist, '404.html'));
writeFileSync(join(dist, '.nojekyll'), '');
const commit = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
writeFileSync(join(dist, 'release.json'), JSON.stringify({ commit, environment: 'pages-guest', base }, null, 2) + '\n');
for (const route of ['thinkers', 'thinkers/asger-aaboe', 'learn']) {
  if (!existsSync(join(dist, route, 'index.html'))) throw new Error('Missing prerendered route: ' + route);
}
if (existsSync(join(dist, 'sw.js'))) throw new Error('Comparison must not register a service worker');
console.log('Pages artifact validated: prefix, route shells, noindex, no worker, release ' + commit);
