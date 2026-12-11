// Opens a page in headless Chrome, waits until document.title === "ready", saves a PNG screenshot.
import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";
const [url, out, W = "1200", H = "627"] = process.argv.slice(2);
const chrome = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", [
  "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-prefers-reduced-motion",
  "--remote-debugging-port=9333", `--window-size=${W},${H}`, "--force-device-scale-factor=1",
  `--user-data-dir=${process.env.TMPDIR || "/tmp"}/cdp-og-profile`, "about:blank"], { stdio: "ignore" });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let target;
for (let i = 0; i < 50 && !target; i++) { await sleep(200); try { target = (await (await fetch("http://127.0.0.1:9333/json/list")).json()).find(t => t.type === "page"); } catch {} }
const ws = new WebSocket(target.webSocketDebuggerUrl); let id = 0; const pend = {};
ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; } };
await new Promise(r => ws.onopen = r);
const send = (method, params = {}) => new Promise(r => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
await send("Emulation.setDeviceMetricsOverride", { width: +W, height: +H, deviceScaleFactor: 1, mobile: false });
await send("Page.enable"); await send("Page.navigate", { url });
let ok = false;
for (let i = 0; i < 150; i++) { await sleep(200); const r = await send("Runtime.evaluate", { expression: "document.title" }); if (r.result?.result?.value === "ready") { ok = true; break; } }
await sleep(800);
const shot = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: +W, height: +H, scale: 1 } });
writeFileSync(out, Buffer.from(shot.result.data, "base64"));
console.log(ok ? "captured after page was ready" : "TIMED OUT waiting for ready; captured anyway");
ws.close(); chrome.kill();
