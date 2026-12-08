import { spawn } from "node:child_process";

const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const PORT = 9915;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const child = spawn(
  EDGE,
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--no-first-run",
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=C:\\Users\\user\\AppData\\Local\\Temp\\opencode\\cdp-menu-${Date.now()}`,
    "--window-size=1440,900",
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
    if (r.result?.exceptionDetails) return "EXC: " + (r.result.exceptionDetails.exception?.description || r.result.exceptionDetails.text);
    return r.result?.result?.value;
  };

  await send("Page.enable");
  await send("Runtime.enable");
  await send("Page.navigate", { url: "http://localhost:3457/" });

  for (let i = 0; i < 40; i++) {
    const ready = await evalJs(
      `document.documentElement.classList.contains("intro-done") && !document.querySelector(".preloader")`,
    );
    if (ready === true) break;
    await sleep(400);
  }

  console.log("SCROLL0:", await evalJs(`Math.round(window.scrollY)`));

  // open menu
  await evalJs(`[...document.querySelectorAll("button")].find(b => b.getAttribute("aria-controls") === "site-menu")?.click()`);
  await sleep(700);
  console.log("MENU OPEN:", await evalJs(`!!document.getElementById("site-menu")`));
  console.log(
    "HEADER Z:",
    await evalJs(`getComputedStyle(document.querySelector("header")).zIndex`),
  );
  console.log(
    "CLOSE BTN VISIBLE:",
    await evalJs(`(() => {
      const b = [...document.querySelectorAll("button")].find(x => x.getAttribute("aria-controls") === "site-menu");
      if (!b) return "missing";
      const r = b.getBoundingClientRect();
      const top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
      return JSON.stringify({ text: b.textContent.trim().slice(0,10), rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }, topEl: top ? top.tagName + "." + (top.className?.toString?.().split(" ")[0] || "") : null, coveredBy: top === b || b.contains(top) ? "SELF" : "OTHER" });
    })()`),
  );

  // click the Work link in the menu
  await evalJs(`[...document.querySelectorAll("#site-menu a")].find(a => a.getAttribute("href") === "#work")?.click()`);
  await sleep(2500);
  console.log("SCROLL AFTER LINK:", await evalJs(`Math.round(window.scrollY)`));
  console.log("TARGET TOP:", await evalJs(`Math.round(document.getElementById("work").getBoundingClientRect().top)`));
  console.log("MENU CLOSED:", await evalJs(`!document.getElementById("site-menu")`));
  console.log("HTML CLASS:", await evalJs(`document.documentElement.className`));
  ws.close();
} finally {
  try {
    spawn("taskkill", ["/T", "/F", "/PID", String(child.pid)], { stdio: "ignore" });
  } catch {
    /* gone */
  }
}
