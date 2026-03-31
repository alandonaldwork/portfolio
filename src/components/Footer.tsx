import React from 'react';
import { motion } from 'framer-motion';
export function Footer() {
  return (
    <footer className="relative py-12 text-center border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <p className="text-sm text-muted font-mono mb-4">
          Alan Donald · Java Backend Developer · Chennai
        </p>
        {/* <p className="text-xs text-white/20">
          Built with React + GSAP + Framer Motion
        </p> */}
      </div>

      <motion.div
        className="absolute top-0 left-0 h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent w-full"
        animate={{
          x: ['-100%', '100%']
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'linear'
        }} />

    </footer>);

}