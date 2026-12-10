// Yandex (va IndexNow'ni qo'llaydigan boshqa qidiruv tizimlari)ga sayt yangilanganini bildiradi.
// Deploy'dan KEYIN ishga tushiring: npm run indexnow
// Kalit fayli public/<kalit>.txt saytda ochiq turadi (IndexNow shuni tekshiradi). Google IndexNow'ni ishlatmaydi:
// unga Search Console'dagi sitemap yetarli.
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const keyFile = readdirSync(join(root, 'public')).find((name) => /^[0-9a-f]{32}\.txt$/.test(name))
if (!keyFile) throw new Error('public/ ichida IndexNow kalit fayli (32 belgili hex .txt) topilmadi')
const key = keyFile.replace('.txt', '')
const sitemap = readFileSync(join(root, 'dist', 'sitemap.xml'), 'utf8')
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
const host = new URL(urlList[0]).host

const res = await fetch('https://yandex.com/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${keyFile}`, urlList }),
})
console.log(`IndexNow (Yandex): ${res.status} ${res.statusText} — ${urlList.length} ta manzil`)
if (!res.ok) console.log(await res.text())
