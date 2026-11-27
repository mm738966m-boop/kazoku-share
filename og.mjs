// シェア画像（1200x630）：node og.mjs "題名（| で改行）" "説明" 出力名.png
import { writeFileSync, mkdtempSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = dirname(fileURLToPath(import.meta.url));
const [title, desc, out] = process.argv.slice(2);
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Zen+Maru+Gothic:wght@700;900&display=block" rel="stylesheet">
<style>
html,body{margin:0;width:1200px;height:630px;overflow:hidden}
body{font-family:"Zen Maru Gothic","Hiragino Maru Gothic ProN",sans-serif;background:linear-gradient(125deg,#0A5A62 0%,#0E7C86 55%,#17A0AB 100%);color:#fff;position:relative}
.glow{position:absolute;width:640px;height:640px;right:-160px;top:-300px;border-radius:50%;background:radial-gradient(circle,rgba(217,164,65,.45),rgba(217,164,65,0) 68%)}
.card{position:absolute;left:56px;top:56px;right:56px;bottom:56px;background:#fff;border-radius:36px;box-shadow:0 20px 50px rgba(0,0,0,.18);border-top:14px solid #D9A441}
.in{position:absolute;left:64px;top:56px;right:330px;bottom:56px;display:flex;flex-direction:column;justify-content:center}
.tag{display:inline-block;align-self:flex-start;background:linear-gradient(90deg,#D9A441,#F0C877);color:#3A2A05;font-weight:900;font-size:28px;border-radius:999px;padding:6px 26px;margin-bottom:24px}
h1{font-size:68px;line-height:1.3;font-weight:900;color:#0A5A62;margin:0 0 22px;word-break:keep-all}
p{font-size:30px;line-height:1.6;font-weight:700;color:#4A6468;margin:0;word-break:keep-all;overflow-wrap:anywhere}
img{position:absolute;right:40px;bottom:30px;width:280px;height:auto}
</style></head><body><div class="glow"></div><div class="card">
<div class="in"><span class="tag">${esc(process.env.TAG || "ここまでの地図")}</span><h1>${esc(title).replace("|","<br>")}</h1><p>${esc(desc)}</p></div>
<img src="file://${ROOT}/img/mascot_point.webp"></div>
</body></html>`;
const dir = mkdtempSync(join(tmpdir(), 'og-'));
const f = join(dir, 'og.html');
writeFileSync(f, html);
execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
  '--force-device-scale-factor=1', '--window-size=1200,630', '--virtual-time-budget=6000',
  `--screenshot=${ROOT}/img/${out}`, `file://${f}`], { stdio: 'ignore' });
console.log('og', out);
