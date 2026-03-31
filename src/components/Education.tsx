import React, { useEffect, useRef, createElement } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { useMediaQuery } from '../hooks/useMediaQuery';
export function Education() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isMobile = useMediaQuery('(max-width: 768px)');
  useEffect(() => {
    if (!containerRef.current) return;
    const particleCount = isMobile ? 20 : 50;
    const container = containerRef.current;
    // Clear existing particles if any
    const existingParticles = container.querySelectorAll('.particle');
    existingParticles.forEach((p) => p.remove());
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className =
      'particle absolute rounded-full bg-accent/20 pointer-events-none';
      const size = gsap.utils.random(2, 5);
      const x = gsap.utils.random(0, 100);
      const y = gsap.utils.random(0, 100);
      const opacity = gsap.utils.random(0.1, 0.4);
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${x}%`;
      particle.style.top = `${y}%`;
      particle.style.opacity = opacity.toString();
      container.appendChild(particle);
      gsap.to(particle, {
        y: `+=${gsap.utils.random(-30, 30)}`,
        x: `+=${gsap.utils.random(-20, 20)}`,
        duration: gsap.utils.random(4, 8),
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: gsap.utils.random(0, 4)
      });
    }
    return () => {
      const particles = container.querySelectorAll('.particle');
      particles.forEach((p) => gsap.killTweensOf(p));
    };
  }, [isMobile]);
  return (
    <section
      ref={containerRef}
      className="relative min-h-[50vh] flex flex-col items-center justify-center py-24 px-6 overflow-hidden bg-[#0a0a0a]">
      
      <motion.div
        initial={{
          scale: 0.8,
          opacity: 0
        }}
        whileInView={{
          scale: 1,
          opacity: 1
        }}
        transition={{
          duration: 0.7,
          ease: [0.34, 1.56, 0.64, 1]
        }}
        viewport={{
          once: true
        }}
        className="bg-surface border border-white/10 rounded-2xl p-10 text-center max-w-md mx-auto relative z-10 shadow-2xl">
        
        <div className="inline-block bg-accent/10 text-accent text-xs font-mono px-3 py-1 rounded-full mb-6">
          BSc CS
        </div>

        <h3 className="text-xl md:text-2xl font-heading font-medium text-[#f0f0f0] mb-2 leading-snug">
          Nazareth College of Arts and Science
        </h3>

        <p className="text-sm text-muted mt-1">Chennai, Tamil Nadu</p>

        <div className="w-12 h-px bg-accent/40 mx-auto my-6" />

        <p className="text-sm font-mono text-muted">May 2019 – Aug 2022</p>
      </motion.div>
    </section>);

}