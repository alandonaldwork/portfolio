import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { useGSAP } from '../hooks/useGSAP';
gsap.registerPlugin(ScrollTrigger);
export function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [roleText, setRoleText] = useState('');
  const roleFullText = 'Java Backend Developer';
  const typewriterStarted = useRef(false);
  const { scrollYProgress } = useScroll();
  useGSAP(() => {
    const tl = gsap.timeline({
      delay: 1.9
    });
    tl.from('.hero-greeting', {
      opacity: 0,
      y: 20,
      duration: 0.5
    }).
    from(
      '.hero-name span',
      {
        clipPath: 'inset(0 100% 0 0)',
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.05
      },
      '-=0.2'
    ).
    call(
      () => {
        typewriterStarted.current = true;
      },
      [],
      '-=0.3'
    ).
    from(
      '.hero-line',
      {
        scaleX: 0,
        transformOrigin: 'left',
        duration: 0.6
      },
      '-=0.8'
    ).
    from(
      '.hero-pills .pill',
      {
        opacity: 0,
        y: 20,
        stagger: 0.1,
        duration: 0.4
      },
      '-=0.3'
    ).
    from('.hero-scroll', {
      opacity: 0,
      duration: 0.5
    });
    gsap.to(contentRef.current, {
      scale: 1.4,
      opacity: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });
  }, []);
  useEffect(() => {
    let i = 0;
    let interval: NodeJS.Timeout;
    const checkStart = setInterval(() => {
      if (typewriterStarted.current) {
        clearInterval(checkStart);
        interval = setInterval(() => {
          setRoleText(roleFullText.substring(0, i + 1));
          i++;
          if (i === roleFullText.length) clearInterval(interval);
        }, 60);
      }
    }, 100);
    return () => {
      clearInterval(checkStart);
      if (interval) clearInterval(interval);
    };
  }, []);
  const nameLetters = 'Alan Donald'.split('');
  return (
    <section
      ref={sectionRef}
      className="hero-section relative h-screen w-full bg-[#0a0a0a] overflow-hidden flex items-center justify-center px-6">
      
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] rounded-full bg-accent/10 blur-[120px]"
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut'
          }} />
        
        <motion.div
          className="absolute top-1/3 right-1/4 w-[35vw] h-[35vw] rounded-full bg-accent-2/10 blur-[100px]"
          animate={{
            x: [0, -40, 0],
            y: [0, 30, 0]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 4
          }} />
        
        <motion.div
          className="absolute bottom-1/4 left-1/3 w-[45vw] h-[45vw] rounded-full bg-accent/5 blur-[150px]"
          animate={{
            x: [0, 20, 0],
            y: [0, 40, 0]
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 8
          }} />
        
      </div>

      <div
        ref={contentRef}
        className="hero-content relative z-10 max-w-5xl w-full">
        
        <p className="hero-greeting text-accent font-mono text-sm md:text-base mb-4 tracking-wider">
          Hello, world. I am
        </p>

        <h1 className="hero-name font-heading text-[clamp(48px,8vw,96px)] font-bold tracking-tight text-[#f0f0f0] leading-none mb-6">
          {nameLetters.map((char, i) =>
          <span key={i} className="inline-block">
              {char === ' ' ? '\u00A0' : char}
            </span>
          )}
        </h1>

        <div className="flex items-center gap-6 mb-10">
          <div className="hero-line h-[2px] w-16 md:w-32 bg-accent" />
          <h2 className="hero-role text-xl md:text-3xl text-muted font-body font-light h-8 md:h-10">
            {roleText}
            <span className="animate-pulse text-accent">_</span>
          </h2>
        </div>

        <div className="hero-pills flex flex-wrap gap-3">
          {['Insurance', 'Healthcare', 'F&B'].map((domain) =>
          <span
            key={domain}
            className="pill border border-accent/30 text-accent text-xs px-4 py-1.5 rounded-full font-mono tracking-wider bg-accent/5 backdrop-blur-sm">
            
              {domain}
            </span>
          )}
        </div>
      </div>

      <motion.div
        className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{
          opacity: useScroll().scrollYProgress.get() > 0.05 ? 0 : 1
        }}>
        
        <div className="w-8 h-12 border-2 border-white/20 rounded-full flex justify-center p-1">
          <motion.div
            className="w-1.5 h-3 bg-accent rounded-full"
            animate={{
              y: [0, 16, 0]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut'
            }} />
          
        </div>
        <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest">
          Scroll
        </span>
      </motion.div>
    </section>);

}