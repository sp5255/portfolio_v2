"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type AnimationContextType = {
  ready: boolean;
  setReady: (ready: boolean) => void;
};

const AnimationContext = createContext<AnimationContextType>({
  ready: false,
  setReady: () => {},
});

export function AnimationProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);

  return (
    <AnimationContext.Provider value={{ ready, setReady }}>
      {children}
    </AnimationContext.Provider>
  );
}

export function useAnimationReady() {
  return useContext(AnimationContext);
}
