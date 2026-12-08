import { spawn } from "node:child_process";
import { writeFile, mkdir } from "node:fs/promises";

const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const PORT = 9400 + (process.pid % 400);
const OUT_DIR = "C:\\Users\\user\\AppData\\Local\\Temp\\opencode";
const BASE = "http://localhost:3457/";
const WIDTH = Number(process.env.SHOT_W || 1440);
const HEIGHT = Number(process.env.SHOT_H || 900);

const shots = [
  { name: "01-hero", scrollTo: null, wait: 4200 },
  { name: "02-about", scrollTo: "#about", wait: 1400 },
  { name: "03-work", scrollTo: "#work", wait: 1400 },
  { name: "03b-work-card", scrollTo: null, wait: 400, scrollY: 2600 },
  { name: "04-toolkit", scrollTo: "#toolkit", wait: 1400 },
  { name: "05-experience", scrollTo: "#experience", wait: 1400 },
  { name: "06-contact", scrollTo: "#contact", wait: 1600 },
  { name: "07-footer", scrollTo: null, wait: 800, scrollY: 999999 },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchJson(url) {
  const res = await fetch(url);
  return res.json();
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });

  const profile = `${OUT_DIR}\\cdp-profile-${Date.now()}`;
  const child = spawn(
    EDGE,
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-extensions",
      `--remote-debugging-port=${PORT}`,
      `--user-data-dir=${profile}`,
      `--window-size=${WIDTH},${HEIGHT}`,
      "about:blank",
    ],
    { stdio: "ignore" },
  );

  try {
    let wsUrl = null;
    for (let i = 0; i < 60 && !wsUrl; i++) {
      try {
        const list = await fetchJson(`http://127.0.0.1:${PORT}/json/list`);
        const page = list.find((t) => t.type === "page");
        if (page) wsUrl = page.webSocketDebuggerUrl;
      } catch {
        /* devtools not ready */
      }
      if (!wsUrl) await sleep(250);
    }
    if (!wsUrl) throw new Error("CDP endpoint never came up");

    const ws = new WebSocket(wsUrl);
    await new Promise((resolve, reject) => {
      ws.addEventListener("open", resolve, { once: true });
      ws.addEventListener("error", reject, { once: true });
    });

    let nextId = 0;
    const pending = new Map();
    ws.addEventListener("message", (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && pending.has(msg.id)) {
        pending.get(msg.id)(msg);
        pending.delete(msg.id);
      }
    });

    const send = (method, params = {}) =>
      new Promise((resolve) => {
        const id = ++nextId;
        pending.set(id, resolve);
        ws.send(JSON.stringify({ id, method, params }));
      });

    await send("Page.enable");
    await send("Runtime.enable");
    await send("Emulation.setDeviceMetricsOverride", {
      width: WIDTH,
      height: HEIGHT,
      deviceScaleFactor: 1,
      mobile: false,
    });

    await send("Page.navigate", { url: BASE });

    for (let i = 0; i < 40; i++) {
      const probe = await send("Runtime.evaluate", {
        expression: `!document.querySelector(".preloader")`,
        returnByValue: true,
      });
      if (probe.result?.result?.value === true) break;
      await sleep(500);
    }

    for (const shot of shots) {
      if (shot.scrollTo) {
        await send("Runtime.evaluate", {
          expression: `(() => {
            const el = document.querySelector(${JSON.stringify(shot.scrollTo)});
            if (!el) return "MISSING";
            const y = el.getBoundingClientRect().top + window.scrollY;
            window.scrollTo(0, y);
            return Math.round(window.scrollY);
          })()`,
          returnByValue: true,
        });
      }
      if (shot.scrollY != null) {
        await send("Runtime.evaluate", {
          expression: `window.scrollTo(0, ${shot.scrollY}); Math.round(window.scrollY);`,
          returnByValue: true,
        });
      }
      await sleep(shot.wait);

      const probe = await send("Runtime.evaluate", {
        expression: `(() => {
          const el = document.elementFromPoint(720, 120);
          const sec = el?.closest("section")?.id;
          if (sec) return Math.round(window.scrollY) + " | " + sec;
          return Math.round(window.scrollY) + " | " + (el?.closest("footer") ? "footer" : "?");
        })()`,
        returnByValue: true,
      });

      const result = await send("Page.captureScreenshot", { format: "png" });
      if (!result.result?.data) {
        console.error(`FAILED ${shot.name}`);
        continue;
      }
      const path = `${OUT_DIR}\\${shot.name}.png`;
      await writeFile(path, Buffer.from(result.result.data, "base64"));
      console.log(`OK ${shot.name} @ ${probe.result?.result?.value}`);
    }

    ws.close();
  } finally {
    try {
      spawn("taskkill", ["/T", "/F", "/PID", String(child.pid)], {
        stdio: "ignore",
      });
    } catch {
      /* already gone */
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
