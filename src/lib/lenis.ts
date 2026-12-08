import type Lenis from "lenis";

let instance: Lenis | null = null;

export function registerLenis(next: Lenis | null): void {
  instance = next;
}

export function getLenis(): Lenis | null {
  return instance;
}

export function lockScroll(): void {
  instance?.stop();
}

export function unlockScroll(): void {
  instance?.start();
}

export function scrollToTarget(target: string | number, offset = 0): void {
  if (instance) {
    instance.scrollTo(target, { offset, duration: 1.4 });
    return;
  }
  if (typeof target === "number") {
    window.scrollTo({ top: target });
    return;
  }
  document.querySelector(target)?.scrollIntoView({ block: "start" });
}
