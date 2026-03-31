import React, { useEffect, useRef, memo } from 'react';
import gsap from 'gsap';
export const Cursor = memo(() => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (navigator.maxTouchPoints > 0) return;
    const xDot = gsap.quickTo(dotRef.current, 'x', {
      duration: 0.1,
      ease: 'power3'
    });
    const yDot = gsap.quickTo(dotRef.current, 'y', {
      duration: 0.1,
      ease: 'power3'
    });
    const xRing = gsap.quickTo(ringRef.current, 'x', {
      duration: 0.25,
      ease: 'power3'
    });
    const yRing = gsap.quickTo(ringRef.current, 'y', {
      duration: 0.25,
      ease: 'power3'
    });
    const onMouseMove = (e: MouseEvent) => {
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);
    };
    const onMouseEnter = () => {
      dotRef.current?.classList.add('hovered');
      ringRef.current?.classList.add('hovered');
    };
    const onMouseLeave = () => {
      dotRef.current?.classList.remove('hovered');
      ringRef.current?.classList.remove('hovered');
    };
    window.addEventListener('mousemove', onMouseMove);
    const addHoverListeners = () => {
      const hoverElements = document.querySelectorAll('[data-cursor="hover"]');
      hoverElements.forEach((el) => {
        el.addEventListener('mouseenter', onMouseEnter);
        el.addEventListener('mouseleave', onMouseLeave);
      });
    };
    addHoverListeners();
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.addedNodes.length) {
          addHoverListeners();
        }
      });
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      observer.disconnect();
      const hoverElements = document.querySelectorAll('[data-cursor="hover"]');
      hoverElements.forEach((el) => {
        el.removeEventListener('mouseenter', onMouseEnter);
        el.removeEventListener('mouseleave', onMouseLeave);
      });
    };
  }, []);
  if (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0) {
    return null;
  }
  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>);

});