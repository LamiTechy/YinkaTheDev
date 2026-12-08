import { spawn } from "node:child_process";
import { writeFile } from "node:fs/promises";

const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const PORT = 9914;
const DIR = "C:\\Users\\user\\AppData\\Local\\Temp\\opencode";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const child = spawn(
  EDGE,
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--no-first-run",
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${DIR}\\cdp-probe4-${Date.now()}`,
    `--window-size=${process.env.SHOT_W || 1440},${process.env.SHOT_H || 900}`,
    "about:blank",
  ],
  { stdio: "ignore" },
);

try {
  let wsUrl = null;
  for (let i = 0; i < 60 && !wsUrl; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      const page = list.find((t) => t.type === "page");
      if (page) wsUrl = page.webSocketDebuggerUrl;
    } catch {
      /* not ready */
    }
    if (!wsUrl) await sleep(250);
  }
  if (!wsUrl) throw new Error("no cdp");

  const ws = new WebSocket(wsUrl);
  await new Promise((res, rej) => {
    ws.addEventListener("open", res, { once: true });
    ws.addEventListener("error", rej, { once: true });
  });

  let id = 0;
  const pending = new Map();
  ws.addEventListener("message", (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) {
      pending.get(m.id)(m);
      pending.delete(m.id);
    }
  });
  const send = (method, params = {}) =>
    new Promise((resolve) => {
      const i = ++id;
      pending.set(i, resolve);
      ws.send(JSON.stringify({ id: i, method, params }));
    });
  const evalJs = async (expression) => {
    const r = await send("Runtime.evaluate", { expression, returnByValue: true });
    return r.result?.result?.value;
  };

  await send("Page.enable");
  await send("Runtime.enable");
  await send("Page.navigate", { url: "http://localhost:3457/" });

  for (let i = 0; i < 40; i++) {
    const ready = await evalJs(
      `document.documentElement.classList.contains("intro-done") && !document.querySelector(".preloader")`,
    );
    if (ready) break;
    await sleep(400);
  }

  console.log(
    "READY:",
    await evalJs(`JSON.stringify({
      classes: document.documentElement.className.includes("custom-cursor"),
      preloader: !!document.querySelector(".preloader"),
      sections: document.querySelectorAll("section").length,
    })`),
  );

  for (const [x, y] of [
    [500, 300],
    [700, 450],
    [720, 420],
  ]) {
    await send("Input.dispatchMouseEvent", {
      type: "mouseMoved",
      x,
      y,
      button: "none",
      pointerType: "mouse",
    });
    await sleep(350);
  }

  console.log(
    "DOT:",
    await evalJs(`(() => {
      const c = [...document.querySelectorAll("div")].find(d => getComputedStyle(d).position === "fixed" && d.getAttribute("aria-hidden") === "true" && getComputedStyle(d).zIndex === "120");
      if (!c) return "NO CONTAINER";
      const dot = c.children[0];
      const ring = c.children[1];
      const dr = dot.getBoundingClientRect();
      const rr = ring.getBoundingClientRect();
      return JSON.stringify({
        display: getComputedStyle(c).display,
        dot: { x: Math.round(dr.x), y: Math.round(dr.y), w: dr.width, bg: getComputedStyle(dot).backgroundColor, op: getComputedStyle(dot).opacity },
        ring: { x: Math.round(rr.x), y: Math.round(rr.y), w: rr.width, border: getComputedStyle(ring).borderColor },
      });
    })()`),
  );

  const full = await send("Page.captureScreenshot", { format: "png" });
  await writeFile(`${DIR}\\cursor-full.png`, Buffer.from(full.result.data, "base64"));

  const clip = await send("Page.captureScreenshot", {
    format: "png",
    clip: { x: 620, y: 340, width: 200, height: 160, scale: 3 },
  });
  await writeFile(`${DIR}\\cursor-clip.png`, Buffer.from(clip.result.data, "base64"));
  console.log("SHOT full + clip");
  ws.close();
} finally {
  try {
    spawn("taskkill", ["/T", "/F", "/PID", String(child.pid)], { stdio: "ignore" });
  } catch {
    /* gone */
  }
}
