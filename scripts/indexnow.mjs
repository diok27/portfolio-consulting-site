import { readdirSync, readFileSync } from "node:fs";

const HOST = readFileSync(new URL("../src/lib/i18n.ts", import.meta.url), "utf8").match(/DOMAIN = "([^"]+)"/)[1];
const key = readdirSync(new URL("../public/", import.meta.url))
  .find((f) => /^[0-9a-f]{32}\.txt$/.test(f))
  ?.slice(0, -4);
if (!key) throw new Error("нет файла ключа public/<KEY>.txt");

const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
console.log(`URL в sitemap: ${urls.length}`);

for (const endpoint of ["https://yandex.com/indexnow", "https://api.indexnow.org/indexnow"]) {
  try {
    const r = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${key}.txt`, urlList: urls }),
    });
    console.log(endpoint, r.status, (await r.text()).slice(0, 200));
  } catch (e) {
    console.log(endpoint, "ошибка:", e.cause?.code ?? e.message);
  }
}
