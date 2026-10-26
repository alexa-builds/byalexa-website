// Optional local QA using an already-running Chrome DevTools endpoint. No dependencies.
// Chrome: --headless --remote-debugging-port=9222 --user-data-dir=/tmp/byalexa-qa
// Run: node scripts/browser-qa.mjs http://localhost:4322
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { inspectWrapping } from "./wrapping-audit.mjs";
const base = process.argv[2] || "http://localhost:4322";
const out = "/private/tmp/byalexa-qa";
const axeSource = process.argv[3]
  ? await readFile(process.argv[3], "utf8")
  : null;
await mkdir(out, { recursive: true });
const targets = await (await fetch("http://127.0.0.1:9222/json/list")).json();
const target = targets.find((target) => target.type === "page");
if (!target) throw new Error("No Chrome page is available.");
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  ws.onopen = resolve;
  ws.onerror = reject;
});
let serial = 0;
const pending = new Map();
const errors = [];
ws.onmessage = ({ data }) => {
  const message = JSON.parse(data);
  if (message.id) {
    const p = pending.get(message.id);
    pending.delete(message.id);
    message.error ? p?.reject(message.error) : p?.resolve(message.result);
  }
  if (message.method === "Runtime.exceptionThrown")
    errors.push(message.params.exceptionDetails);
  if (
    message.method === "Log.entryAdded" &&
    message.params.entry.level === "error"
  )
    errors.push(message.params.entry);
};
function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++serial;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
}
async function evaluate(expression) {
  const result = await send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
    userGesture: true,
  });
  if (result.exceptionDetails)
    throw new Error(JSON.stringify(result.exceptionDetails));
  return result.result.value;
}
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
await send("Page.enable");
await send("Runtime.enable");
await send("Log.enable");
const routes = [
  "/",
  "/work/saucedemo-qa-product-improvements/",
  "/work/nike-product-discovery-ux-audit/",
];
const results = [];
const accessibility = [];
for (const width of [1440, 1024, 768, 390, 320]) {
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: width < 500,
  });
  for (const route of routes) {
    const name = route === "/" ? "home" : route.split("/")[2].split("-")[0];
    await send("Page.navigate", { url: base + route });
    await pause(600);
    await evaluate("document.fonts.ready");
    await evaluate(
      `new Promise(async resolve => { for(let y=0;y<document.documentElement.scrollHeight;y+=650){scrollTo({top:y,behavior:'instant'});await new Promise(r=>setTimeout(r,70));}await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));scrollTo({top:0,behavior:'instant'});document.querySelector('astro-dev-toolbar')?.remove();resolve(true);})`,
    );
    await pause(700);
    const checks = await evaluate(
      `({title:document.title,width:innerWidth,scrollWidth:document.documentElement.scrollWidth,h1:document.querySelectorAll('h1').length,missingImages:[...document.images].filter(i=>!i.complete||i.naturalWidth===0).map(i=>i.src),overflow:[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.right>innerWidth+1||r.left<-1}).map(e=>e.tagName+'.'+e.className).slice(0,12),fonts:document.fonts.check('16px "DM Sans"')&&document.fonts.check('16px "Instrument Serif"')})`,
    );
    checks.typography = await evaluate(`(${inspectWrapping.toString()})()`);
    checks.contact = await evaluate(
      `(() => { const a=document.querySelector('a[href^="mailto:"][href*="subject="]'); if(!a)return false;const u=new URL(a.href);return u.pathname==='hello.byalexa@gmail.com' && u.searchParams.get('subject')==='Let’s talk about my product' && u.searchParams.get('body').includes('Goals and preferred timing:');})()`,
    );
    if (route !== "/") {
      checks.reports = await evaluate(
        `Promise.all([...document.querySelectorAll('.report-image-link,.case-cover-link')].map(async a=>{const r=await fetch(a.href);const action=a.querySelector('.report-preview-action') || a.querySelector(':scope > span');return {status:r.status,type:r.headers.get('content-type'),actionVisible:!!action&&getComputedStyle(action).display!=='none',touchHeight:action?.getBoundingClientRect().height};}))`,
      );
      checks.pdf = await evaluate(
        `(async()=>{const preview=document.querySelector('.case-actions a[target="_blank"]');const download=document.querySelector('.case-actions a[download]');const r=await fetch(download.href);const bytes=new Uint8Array(await r.arrayBuffer());return {status:r.status,valid:String.fromCharCode(...bytes.slice(0,5))==='%PDF-',sameReport:preview.href===download.href,previewLabel:preview.textContent.trim(),downloadLabel:download.textContent.trim()};})()`,
      );
    }
    if (width === 390 && route === "/") {
      await evaluate(`document.querySelector('.menu-toggle').click()`);
      checks.menuOpen = await evaluate(
        `document.querySelector('.menu-toggle').getAttribute('aria-expanded')==='true' && getComputedStyle(document.querySelector('#main-navigation')).display==='flex'`,
      );
      await send("Input.dispatchKeyEvent", {
        type: "keyDown",
        key: "Escape",
        code: "Escape",
        windowsVirtualKeyCode: 27,
      });
      checks.escapeCloses = await evaluate(
        `document.querySelector('.menu-toggle').getAttribute('aria-expanded')==='false' && document.activeElement===document.querySelector('.menu-toggle')`,
      );
      await evaluate(
        `document.querySelector('.menu-toggle').click();document.querySelector('#main-navigation a').click()`,
      );
      await pause(400);
      checks.linkCloses = await evaluate(
        `document.querySelector('.menu-toggle').getAttribute('aria-expanded')==='false' && location.hash==='#services'`,
      );
      await evaluate(
        `history.replaceState(null,'','/');scrollTo({top:0,behavior:'instant'});document.activeElement?.blur()`,
      );
    }
    if (axeSource && [1440, 390].includes(width)) {
      await evaluate(axeSource);
      const audit = await evaluate(
        `axe.run(document, {runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}}).then(r=>({passes:r.passes.length,violations:r.violations.map(v=>({id:v.id,impact:v.impact,description:v.description,nodes:v.nodes.map(n=>({html:n.html,summary:n.failureSummary}))}))}))`,
      );
      accessibility.push({ name, width, ...audit });
    }
    results.push({ name, ...checks });
    if ([1440, 768, 390].includes(width)) {
      await evaluate(`scrollTo({top:0,behavior:'instant'})`);
      await pause(120);
      const { cssContentSize } = await send("Page.getLayoutMetrics");
      const screenshot = await send("Page.captureScreenshot", {
        format: "png",
        captureBeyondViewport: true,
        clip: { x: 0, y: 0, width, height: cssContentSize.height, scale: 1 },
      });
      await writeFile(
        `${out}/${name}-${width}.png`,
        Buffer.from(screenshot.data, "base64"),
      );
    }
    if (route !== "/" && width === 1440) {
      await evaluate(
        `document.querySelector('.case-actions a[target="_blank"]').click()`,
      );
      await pause(600);
      const { targetInfos } = await send("Target.getTargets");
      const pdfTarget = targetInfos.find(
        (t) =>
          t.type === "page" &&
          t.url.includes("/portfolio/") &&
          t.url.endsWith(".pdf"),
      );
      checks.previewOpensTab = !!pdfTarget;
      results.at(-1).previewOpensTab = checks.previewOpensTab;
      if (pdfTarget)
        await send("Target.closeTarget", { targetId: pdfTarget.targetId });
      const href = await evaluate(
        `document.querySelector('.report-image-link').href`,
      );
      await evaluate(
        `document.querySelector('.report-image-link img').click()`,
      );
      await pause(500);
      checks.previewImageClick = await evaluate(
        `location.href===${JSON.stringify(href)} && !!document.querySelector('img')?.naturalWidth`,
      );
      results.at(-1).previewImageClick = checks.previewImageClick;
    }
  }
}
await send("Emulation.setEmulatedMedia", {
  features: [{ name: "prefers-reduced-motion", value: "reduce" }],
});
await send("Page.navigate", { url: base + "/" });
await pause(500);
const reducedMotion = await evaluate(
  `({scrollBehavior:getComputedStyle(document.documentElement).scrollBehavior,hidden:document.querySelectorAll('.will-reveal:not(.is-visible)').length})`,
);
await send("Emulation.setScriptExecutionDisabled", { value: true });
await send("Page.navigate", { url: base + "/" });
await pause(500);
const noJs = await evaluate(
  `({nav:getComputedStyle(document.querySelector('#main-navigation')).display,hidden:[...document.querySelectorAll('[data-reveal]')].some(e=>getComputedStyle(e).opacity==='0')})`,
);
await send("Emulation.setScriptExecutionDisabled", { value: false });
await send("Emulation.setEmulatedMedia", { features: [] });
await writeFile(
  `${out}/results.json`,
  JSON.stringify(
    { results, accessibility, reducedMotion, noJs, errors },
    null,
    2,
  ),
);
console.log(
  JSON.stringify(
    { results, accessibility, reducedMotion, noJs, errors, screenshots: out },
    null,
    2,
  ),
);
ws.close();
if (
  results.some(
    (r) =>
      r.scrollWidth > r.width ||
      r.h1 !== 1 ||
      r.missingImages.length ||
      r.typography.stranded.length ||
      r.typography.overflowing.length ||
      !r.contact ||
      (r.pdf && (!r.pdf.valid || !r.pdf.sameReport)) ||
      r.reports?.some(
        (report) =>
          report.status !== 200 ||
          !report.actionVisible ||
          report.touchHeight < 44,
      ) ||
      r.previewOpensTab === false ||
      r.previewImageClick === false,
  ) ||
  accessibility.some((a) => a.violations.length) ||
  errors.length ||
  noJs.nav === "none" ||
  noJs.hidden
)
  process.exitCode = 1;
