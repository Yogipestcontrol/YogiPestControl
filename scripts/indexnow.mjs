// Tells Bing (and the other IndexNow engines) about every page in the live sitemap.
// ChatGPT search leans on Bing's index, so run this after a deploy that adds or changes pages:
//   npm run indexnow
// The key file lives at public/<KEY>.txt so the engines can confirm we own the site.

const HOST = "yogispestcontrol.com";
const KEY = "f9249f60f6d7cf9e677ab37ecd678352";
const SITEMAP = `https://${HOST}/sitemap.xml`;

const xml = await (await fetch(SITEMAP)).text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
if (!urls.length) throw new Error(`No URLs found in ${SITEMAP}`);

const keyCheck = await fetch(`https://${HOST}/${KEY}.txt`);
if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) {
  throw new Error("Key file is not live yet. Deploy first, then run this again.");
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: `https://${HOST}/${KEY}.txt`,
    urlList: urls,
  }),
});

console.log(`Submitted ${urls.length} URLs: HTTP ${res.status} ${res.statusText}`);
const body = await res.text();
if (body) console.log(body);
if (res.status >= 300) process.exit(1);
