import React, { useState } from 'react';
import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence } from
'framer-motion';
import { Menu, X } from 'lucide-react';
import { useSmoothScroll } from '../context/SmoothScrollContext';
export function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const lenis = useSmoothScroll();
  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 80);
  });
  const handleScrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    const el = document.querySelector(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top,
        behavior: 'smooth'
      });
    }
  };
  const navLinks = [
  {
    name: 'Story',
    href: '#story'
  },
  {
    name: 'Arsenal',
    href: '#arsenal'
  },
  {
    name: 'Work',
    href: '#work'
  },
  {
    name: 'Contact',
    href: '#contact'
  }];

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-40 px-6 py-4 transition-colors duration-300"
        animate={{
          background: isScrolled ? 'rgba(10,10,10,0.85)' : 'rgba(10,10,10,0)',
          backdropFilter: isScrolled ? 'blur(12px)' : 'blur(0px)',
          borderBottom: isScrolled ?
          '1px solid rgba(255,255,255,0.05)' :
          '1px solid rgba(255,255,255,0)'
        }}>
        
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div
            className="font-heading font-bold text-xl text-accent cursor-pointer"
            onClick={() => handleScrollTo('body')}
            data-cursor="hover">
            
            AD
          </div>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) =>
            <div
              key={link.name}
              className="relative group cursor-pointer text-sm font-mono text-[#f0f0f0]/80 hover:text-[#f0f0f0] transition-colors"
              onClick={() => handleScrollTo(link.href)}
              data-cursor="hover">
              
                {link.name}
                <motion.div className="absolute -bottom-1 left-0 right-0 h-[1px] bg-accent origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" />
              </div>
            )}
          </div>

          <button
            className="md:hidden text-[#f0f0f0]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen &&
        <motion.div
          initial={{
            y: '-100%'
          }}
          animate={{
            y: 0
          }}
          exit={{
            y: '-100%'
          }}
          transition={{
            duration: 0.5,
            ease: [0.76, 0, 0.24, 1]
          }}
          className="fixed inset-0 z-30 bg-surface flex flex-col items-center justify-center gap-8 md:hidden">
          
            {navLinks.map((link) =>
          <div
            key={link.name}
            className="font-heading text-3xl font-bold text-[#f0f0f0] cursor-pointer"
            onClick={() => handleScrollTo(link.href)}>
            
                {link.name}
              </div>
          )}
          </motion.div>
        }
      </AnimatePresence>
    </>);

}