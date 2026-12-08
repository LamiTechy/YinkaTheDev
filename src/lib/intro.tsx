"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { MotionConfig } from "framer-motion";
import { unlockScroll } from "@/lib/lenis";

interface IntroState {
  introDone: boolean;
  completeIntro: () => void;
}

const IntroContext = createContext<IntroState>({
  introDone: false,
  completeIntro: () => {},
});

export function IntroProvider({ children }: { children: ReactNode }) {
  const [introDone, setIntroDone] = useState(false);

  const completeIntro = useCallback(() => {
    setIntroDone(true);
    const root = document.documentElement;
    root.classList.add("intro-done");
    root.classList.remove("is-loading");
    unlockScroll();
  }, []);

  const value = useMemo(
    () => ({ introDone, completeIntro }),
    [introDone, completeIntro],
  );

  return (
    <IntroContext.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </IntroContext.Provider>
  );
}

export function useIntro(): IntroState {
  return useContext(IntroContext);
}
