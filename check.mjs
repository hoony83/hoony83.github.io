// Run before every push: node check.mjs        After it is live: node check.mjs --live
import fs from 'node:fs';

const SITE = 'https://hoony83.github.io/', APP = SITE + 'one-wave-pro/';
const NAVER = '<meta name="naver-site-verification" content="42474ab5bd351201ce2b398b69f7a6e41504680e" />';
const GOOGLE = '<meta name="google-site-verification" content="AoJ52R9Wul9mbUYKKqtOX7Ia5eyBqYIJBdr8TSRT8Iw" />';
const live = process.argv.includes('--live');
let bad = 0;
const ok = (pass, what) => { if (!pass) bad++; console.log((pass ? 'ok    ' : 'FAIL  ') + what); };
const once = (text, part) => text.split(part).length === 2;
const get = async (url) => {
  const r = await fetch(url, { redirect: 'manual', cache: 'no-store' });
  ok(r.status === 200, `${url} answers ${r.status}`);
  return r.text();
};
const read = (name) => (live ? get(SITE + (name === 'index.html' ? '' : name)) : fs.readFileSync(new URL(name, import.meta.url), 'utf8'));

const page = await read('index.html'), robots = await read('robots.txt'), map = await read('sitemap.xml');
ok(once(page, NAVER) && page.indexOf(NAVER) > page.indexOf('<head>') && page.indexOf(NAVER) < page.indexOf('</head>'), 'the Naver tag is in the head, once');
ok(!/noindex/i.test(page), 'the root page may be indexed');
ok(!/<script|serviceWorker|localStorage/i.test(page), 'the root page has no script');
ok(page.includes(`href="${APP}"`), 'the root page links to the calculator');
ok(/^User-agent: \*$/m.test(robots) && /^Allow: \/$/m.test(robots) && !/^Disallow:/mi.test(robots), 'robots.txt blocks nothing');
ok(robots.includes(`Sitemap: ${SITE}sitemap.xml`) && robots.includes(`Sitemap: ${APP}sitemap.xml`), 'robots.txt names both sitemaps');
ok([...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).join() === [SITE, APP].join(), 'the sitemap lists the root page and the calculator');
if (live) {
  const app = (await get(APP)).replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ''), file = await get(APP + 'googleb5b79d93d2272940.html'), appMap = await get(APP + 'sitemap.xml');
  ok(['<head>', GOOGLE, '</head>', '<body>'].every((t, i, all) => once(app, t) && (!i || app.indexOf(all[i - 1]) < app.indexOf(t))), 'the Google tag is between <head> and </head> in the source of the calculator, once');
  ok(file.trimEnd() === 'google-site-verification: googleb5b79d93d2272940.html', 'the Google verification file is unchanged');
  ok(appMap.includes(`<loc>${APP}</loc>`), 'the calculator sitemap lists the calculator');
} else {
  ok(!fs.existsSync(new URL('CNAME', import.meta.url)) && !fs.existsSync(new URL('one-wave-pro', import.meta.url)), 'no CNAME file and no one-wave-pro folder');
}
console.log(bad ? `\n${bad} FAILED: do not publish` : '\nALL OK');
process.exitCode = bad ? 1 : 0;
