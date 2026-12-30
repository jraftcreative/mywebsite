// Tell Bing (and other IndexNow engines) that pages changed. Run AFTER a deploy
// is live and the Cloudflare cache is purged.
//   node scripts/indexnow.mjs https://jraftcreative.com/blog/some-post/ ...   (specific URLs)
//   node scripts/indexnow.mjs --all                                            (every URL in the sitemap)
// The key file public/2db9c7824c4af0e4685db7110acd836b.txt must stay on the site.
const HOST = 'jraftcreative.com';
const KEY = '2db9c7824c4af0e4685db7110acd836b';
let urls = process.argv.slice(2).filter((a) => a.startsWith('https://'));
if (process.argv.includes('--all')) {
  const idx = await (await fetch('https://' + HOST + '/sitemap-index.xml')).text();
  for (const sm of [...idx.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])) {
    const xml = await (await fetch(sm)).text();
    urls.push(...[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
  }
}
urls = [...new Set(urls)].filter((u) => new URL(u).host === HOST);
if (!urls.length) { console.error('No URLs given.'); process.exit(1); }
const r = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: 'https://' + HOST + '/' + KEY + '.txt', urlList: urls }),
});
console.log('IndexNow', r.status, r.statusText, '-', urls.length, 'URL(s)');
process.exit(r.status === 200 || r.status === 202 ? 0 : 1);
