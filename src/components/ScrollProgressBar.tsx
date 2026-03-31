import React, { useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { useGSAP } from '../hooks/useGSAP';
gsap.registerPlugin(ScrollTrigger);
export function ScrollProgressBar() {
  const progressRef = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.to(progressRef.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3
      }
    });
  }, []);
  return (
    <div
      ref={progressRef}
      className="fixed top-0 left-0 h-[2px] bg-accent z-50 w-full origin-left scale-x-0" />);


}