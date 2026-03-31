import React, { useEffect, useState, createContext, useContext } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
interface SmoothScrollInstance {
  scrollTo: (
  target: string | number,
  options?: {
    offset?: number;
  })
  => void;
}
const SmoothScrollContext = createContext<SmoothScrollInstance | null>(null);
export const useSmoothScroll = () => useContext(SmoothScrollContext);
export function SmoothScrollProvider({
  children


}: {children: React.ReactNode;}) {
  const [instance, setInstance] = useState<SmoothScrollInstance | null>(null);
  useEffect(() => {
    const scrollInstance: SmoothScrollInstance = {
      scrollTo: (target, options) => {
        const offset = options?.offset ?? 0;
        if (typeof target === 'string') {
          const el = document.querySelector(target);
          if (el) {
            const top = el.getBoundingClientRect().top + window.scrollY + offset;
            window.scrollTo({
              top,
              behavior: 'smooth'
            });
          }
        } else {
          window.scrollTo({
            top: target + offset,
            behavior: 'smooth'
          });
        }
      }
    };
    setInstance(scrollInstance);
    gsap.ticker.lagSmoothing(0, 0);
    return () => {};
  }, []);
  return (
    <SmoothScrollContext.Provider value={instance}>
      {children}
    </SmoothScrollContext.Provider>);

}