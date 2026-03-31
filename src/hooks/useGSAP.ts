import { useLayoutEffect } from 'react';
import gsap from 'gsap';

export function useGSAP(callback: () => void, dependencies: any[] = []) {
  useLayoutEffect(() => {
    const ctx = gsap.context(callback);
    return () => ctx.revert();
  }, dependencies);
}