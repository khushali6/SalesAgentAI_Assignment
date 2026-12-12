// Usage: node make.mjs hi|en [--cards-only] [--web-only] [--audio-only]
// Builds ../videos/aangan_voice_agent_demo_<lang>.mp4 from live-site capture, caption cards,
// text-to-speech narration (macOS `say`) and the real call recordings.
import { chromium } from "playwright";
import { spawn, execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { hi, en, SITE } from "./content.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const langKey = process.argv[2];
const C = { hi, en }[langKey];
if (!C) throw new Error("usage: node make.mjs hi|en");
const flags = new Set(process.argv.slice(3));

const FPS = 30, CARD_FPS = 24;
const WORK = path.join(HERE, "work", langKey);
fs.mkdirSync(WORK, { recursive: true });
fs.mkdirSync(path.join(ROOT, "videos"), { recursive: true });
const OUT = path.join(ROOT, "videos", `aangan_voice_agent_demo_${langKey}.mp4`);

const sh = (cmd, args) => execFileSync(cmd, args, { stdio: ["ignore", "pipe", "pipe"] }).toString();
const dur = (f) => parseFloat(sh("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (...a) => console.log(`[${langKey}]`, ...a);

// ------------------------------------------------------------------ 1. narration audio
const narrFiles = {};
const narrDur = {};
for (const [k, text] of Object.entries(C.narr)) {
  const txt = path.join(WORK, `${k}.txt`), aiff = path.join(WORK, `${k}.aiff`), wav = path.join(WORK, `${k}.wav`);
  if (!fs.existsSync(wav)) {
    fs.writeFileSync(txt, text, "utf8");
    sh("say", ["-v", C.voice, "-r", String(C.rate), "-o", aiff, "-f", txt]);
    sh("ffmpeg", ["-y", "-i", aiff, "-ar", "44100", "-ac", "1", wav]);
  }
  narrFiles[k] = wav;
  narrDur[k] = dur(wav);
}
log("narration seconds:", Object.fromEntries(Object.entries(narrDur).map(([k, v]) => [k, +v.toFixed(1)])));

// ------------------------------------------------------------------ 2. timeline
const sc = {}; // scene -> {total, ...}
sc.intro = { total: narrDur.n1 + 2.0, narr: [{ start: 0.7, dur: narrDur.n1, text: C.narr.n1, key: "n1" }] };

const T3 = Math.max(0.6 + narrDur.n2 + 0.9, 24);
sc.web = {
  T3,
  total: T3 + narrDur.n3 + 2.6,
  narr: [{ start: 0.6, dur: narrDur.n2, text: C.narr.n2, key: "n2" }, { start: T3, dur: narrDur.n3, text: C.narr.n3, key: "n3" }],
};

{
  const narr = [{ start: 0.6, dur: narrDur.n4, text: C.narr.n4, key: "n4" }];
  const clips = [];
  let cursor = 0.6 + narrDur.n4 + 0.8;
  C.callClips.forEach((cl, i) => {
    const d = cl.to - cl.from;
    clips.push({
      start: cursor, dur: d, src: cl.src, from: cl.from, to: cl.to,
      lines: cl.lines.map(([a, b, who, text]) => ({ t: a - cl.from, end: b - cl.from, who, text })),
    });
    cursor += d + 0.6;
    if (i === 0 && C.narr.n4b) {
      narr.push({ start: cursor, dur: narrDur.n4b, text: C.narr.n4b, key: "n4b" });
      cursor += narrDur.n4b + 0.8;
    }
  });
  sc.call = { total: cursor + 0.6, narr, clips };
}
sc.status = { total: Math.max(narrDur.n5 + 2.2, 4.5), narr: [{ start: 0.6, dur: narrDur.n5, text: C.narr.n5, key: "n5" }] };
sc.end = { total: Math.max(narrDur.n6 + 2.0, 5.0), narr: [{ start: 0.6, dur: narrDur.n6, text: C.narr.n6, key: "n6" }] };

const order = ["intro", "web", "call", "status", "end"];
let off = 0;
for (const k of order) { sc[k].offset = off; off += sc[k].total; }
const TOTAL = off;
log("scene seconds:", Object.fromEntries(order.map((k) => [k, +sc[k].total.toFixed(1)])), "total", +TOTAL.toFixed(1));

// ------------------------------------------------------------------ 3. caption-card scenes (deterministic frames)
async function renderCards(browser) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  await page.goto(pathToFileURL(path.join(HERE, "cards.html")).href, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const labels = { agent: C.agentLabel, caller: C.callerLabel, badgeLive: C.badgeLive, badgeNarr: C.badgeNarr };
  const defs = {
    intro: { kind: "intro", ...C.intro, narr: sc.intro.narr },
    call: { kind: "call", clips: sc.call.clips, narr: sc.call.narr },
    status: { kind: "status", title: C.status.title, bullets: C.status.bullets, narr: sc.status.narr },
    end: { kind: "end", ...C.end, narr: sc.end.narr },
  };
  for (const name of ["intro", "call", "status", "end"]) {
    const out = path.join(WORK, `${name}.mp4`);
    const n = Math.ceil(sc[name].total * CARD_FPS);
    const ff = spawn("ffmpeg", ["-y", "-f", "image2pipe", "-framerate", String(CARD_FPS), "-c:v", "mjpeg", "-i", "-",
      "-vf", `fps=${FPS},format=yuv420p`, "-c:v", "libx264", "-crf", "17", "-preset", "veryfast", out], { stdio: ["pipe", "ignore", "ignore"] });
    await page.evaluate(([c, l]) => window.setup(c, l), [defs[name], labels]);
    for (let i = 0; i < n; i++) {
      await page.evaluate((t) => window.renderAt(t), i / CARD_FPS);
      const buf = await page.screenshot({ type: "jpeg", quality: 92 });
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
    }
    ff.stdin.end();
    await new Promise((r) => ff.on("close", r));
    log("card scene done:", name, `${n} frames`);
  }
  await page.close();
}

// ------------------------------------------------------------------ 4. live website capture
async function recordWeb(browser) {
  const vdir = path.join(WORK, "webrec");
  fs.rmSync(vdir, { recursive: true, force: true });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, recordVideo: { dir: vdir, size: { width: 1280, height: 720 } } });
  const page = await ctx.newPage();
  const created = Date.now();
  await page.goto(SITE, { waitUntil: "networkidle" });
  await page.waitForSelector("#heroCanvas.ready", { timeout: 20000 });

  // visible cursor + narration subtitle (popover so it stays above the open dialog)
  await page.evaluate(() => {
    const st = document.createElement("style");
    st.textContent = `
      #vcur{position:fixed;left:0;top:0;width:22px;height:22px;border-radius:50%;background:rgba(43,139,242,.35);border:2px solid #2b8bf2;pointer-events:none;z-index:2147483647;transform:translate(-100px,-100px)}
      #vsub{pointer-events:none;position:fixed;inset:auto 0 26px 0;margin:0 auto;width:fit-content;max-width:1100px;border:0;padding:12px 22px;border-radius:6px;background:rgba(255,255,255,.94);color:#14161c;font:24px/1.45 "Inter Tight","Kohinoor Devanagari","Devanagari Sangam MN",Arial,sans-serif;text-align:center;box-shadow:0 8px 30px rgba(0,0,0,.18)}`;
    document.head.appendChild(st);
    const cur = document.createElement("div"); cur.id = "vcur"; document.body.appendChild(cur);
    addEventListener("mousemove", (e) => { cur.style.transform = `translate(${e.clientX - 11}px,${e.clientY - 11}px)`; }, true);
    const sub = document.createElement("div"); sub.id = "vsub"; sub.setAttribute("popover", "manual"); document.body.appendChild(sub);
    window.__sub = (txt) => { sub.textContent = txt || ""; try { sub.hidePopover(); } catch {} if (txt) sub.showPopover(); };
  });

  const t0 = Date.now();
  const readyOffset = (t0 - created) / 1000;
  const now = () => (Date.now() - t0) / 1000;
  const until = async (s) => { const w = s - now(); if (w > 0) await sleep(w * 1000); };
  const setSub = (txt) => page.evaluate((x) => window.__sub(x), txt);
  const scrollTo = (y, ms) => page.evaluate(([y, ms]) => new Promise((res) => {
    const y0 = scrollY, s = performance.now();
    const f = (n) => { const k = Math.min(1, (n - s) / ms); const e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; scrollTo(0, y0 + (y - y0) * e); k < 1 ? requestAnimationFrame(f) : res(); };
    requestAnimationFrame(f);
  }), [y, ms]);
  const topOf = (sel, extra = 0) => page.evaluate(([s, x]) => document.querySelector(s).getBoundingClientRect().top + scrollY + x, [sel, extra]);
  const moveTo = async (loc) => { const b = await loc.boundingBox(); await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 18 }); };

  const { T3: T3_, total } = { T3: sc.web.T3, total: sc.web.total };

  // hero: sweep the pointer so the sky tears
  await until(0.6); await setSub(sc.web.narr[0].text);
  const sweepEnd = 5.2;
  while (now() < sweepEnd) {
    const t = now();
    await page.mouse.move(640 + 400 * Math.sin(t * 1.9), 290 + 120 * Math.sin(t * 2.9 + 1));
    await sleep(14);
  }
  await page.mouse.click(520, 330); // a click tear
  await until(5.6);
  await scrollTo(await topOf("#features", -30), 3600);

  // feature tabs
  const tabs = page.locator(".tab");
  const tStart = 10.6, tEnd = T3_ - 3.6;
  const step = (tEnd - tStart) / 3;
  for (let i = 1; i <= 3; i++) {
    await until(tStart + (i - 1) * step);
    await moveTo(tabs.nth(i)); await tabs.nth(i).click();
  }

  // night band, then the demo-call dialog (not submitted)
  await until(T3_ - 3.4);
  await scrollTo(await topOf("#night", -150), 2800);
  await until(T3_ - 0.4);
  await setSub(sc.web.narr[1].text);
  const cta = page.locator("#contact");
  await moveTo(cta); await cta.click();
  await sleep(500);
  await setSub(sc.web.narr[1].text); // re-show above the dialog
  await until(T3_ + 0.9);
  await page.locator("#callForm input[name=name]").click();
  await page.keyboard.type("Demo Caller", { delay: 85 });
  await page.locator("#callForm input[name=phone]").click();
  await page.keyboard.type("+919876543210", { delay: 85 });
  await until(T3_ + 4.4);
  await page.locator("#callForm select[name=lang]").selectOption(langKey === "hi" ? "hi" : "en");
  await until(total - 1.6);
  await moveTo(page.locator("#callCancel")); await page.locator("#callCancel").click();
  await setSub("");
  await until(total);

  await ctx.close();
  const vid = fs.readdirSync(vdir).find((f) => f.endsWith(".webm"));
  const raw = path.join(vdir, vid);
  const out = path.join(WORK, "web.mp4");
  sh("ffmpeg", ["-y", "-ss", readyOffset.toFixed(2), "-i", raw, "-t", total.toFixed(2),
    "-vf", `fps=${FPS},scale=1280:720,tpad=stop_mode=clone:stop_duration=3,format=yuv420p`, "-t", total.toFixed(2),
    "-c:v", "libx264", "-crf", "17", "-preset", "veryfast", out]);
  log("web scene done; ready offset", readyOffset.toFixed(2), "s");
}

// ------------------------------------------------------------------ 5. audio mix + mux
function mixAndMux() {
  const inputs = [], chains = [], labels = [];
  let idx = 0;
  const addNarr = (scene) => {
    for (const n of sc[scene].narr) {
      inputs.push("-i", narrFiles[n.key]);
      const ms = Math.round((sc[scene].offset + n.start) * 1000);
      chains.push(`[${idx}:a]aresample=44100,volume=1.0,adelay=${ms}|${ms}[a${idx}]`);
      labels.push(`[a${idx}]`); idx++;
    }
  };
  order.forEach(addNarr);
  for (const cl of sc.call.clips) {
    inputs.push("-i", path.join(ROOT, cl.src));
    const ms = Math.round((sc.call.offset + cl.start) * 1000);
    chains.push(`[${idx}:a]atrim=start=${cl.from}:end=${cl.to},asetpts=PTS-STARTPTS,pan=mono|c0=0.5*c0+0.5*c1,aresample=44100,highpass=f=120,volume=2.2,afade=t=in:d=0.03,afade=t=out:st=${(cl.to - cl.from - 0.1).toFixed(2)}:d=0.1,adelay=${ms}|${ms}[a${idx}]`);
    labels.push(`[a${idx}]`); idx++;
  }
  const filter = `${chains.join(";")};${labels.join("")}amix=inputs=${labels.length}:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=11,apad[aout]`;
  const audio = path.join(WORK, "mix.wav");
  sh("ffmpeg", ["-y", ...inputs, "-filter_complex", filter, "-map", "[aout]", "-t", TOTAL.toFixed(2), "-ar", "44100", "-ac", "2", audio]);
  log("audio mixed", +dur(audio).toFixed(1), "s");

  const list = path.join(WORK, "concat.txt");
  fs.writeFileSync(list, order.map((k) => `file '${path.join(WORK, k + ".mp4")}'`).join("\n"));
  const silent = path.join(WORK, "all.mp4");
  sh("ffmpeg", ["-y", "-f", "concat", "-safe", "0", "-i", list, "-c", "copy", silent]);
  sh("ffmpeg", ["-y", "-i", silent, "-i", audio, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-t", TOTAL.toFixed(2), "-movflags", "+faststart", OUT]);
  log("WROTE", OUT, `${(fs.statSync(OUT).size / 1e6).toFixed(1)} MB`, `${dur(OUT).toFixed(1)} s`);
}

// ------------------------------------------------------------------ run
const browser = await chromium.launch({ channel: "chrome", headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  if (!flags.has("--web-only") && !flags.has("--audio-only")) await renderCards(browser);
  if (!flags.has("--cards-only") && !flags.has("--audio-only")) await recordWeb(browser);
} finally { await browser.close(); }
if (!flags.has("--cards-only") && !flags.has("--web-only")) mixAndMux();
