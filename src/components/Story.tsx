import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { useGSAP } from '../hooks/useGSAP';
gsap.registerPlugin(ScrollTrigger);
export function Story() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.from('.story-word', {
      y: 40,
      opacity: 0,
      stagger: 0.05,
      scrollTrigger: {
        trigger: '.story-title',
        start: 'top 80%'
      }
    });
    const paths = gsap.utils.toArray('.diagram-path');
    gsap.from(paths, {
      strokeDashoffset: (i, el: any) => el.getTotalLength(),
      duration: 1.5,
      ease: 'power2.out',
      stagger: 0.2,
      scrollTrigger: {
        trigger: '.svg-diagram',
        start: 'top 70%'
      }
    });
    gsap.from('.diagram-node', {
      scale: 0,
      ease: 'back.out(1.7)',
      stagger: 0.15,
      scrollTrigger: {
        trigger: '.svg-diagram',
        start: 'top 70%'
      }
    });
    gsap.to('.diagram-path', {
      opacity: 0.3,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
    gsap.to(leftRef.current, {
      y: -60,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        scrub: 1
      }
    });
  }, []);
  const lines = [
  '2.7 years ago, I wrote my first Spring Boot endpoint.',
  "Today, I architect systems that don't break at 3am.",
  "I've built insurance platforms that protect people,",
  'healthcare backends that connect doctors to patients,',
  'and restaurant systems that handle hundreds of orders — live.',
  'I believe in clean code, SOLID principles, and test-driven development.',
  'My pipelines are automated, my logs are observable, and my deployments are seamless.',
  "Because good architecture isn't just about making it work — it's about making it last."];

  const stats = [
  {
    value: '2.7+',
    label: 'Years Exp'
  },
  {
    value: '3',
    label: 'Domains'
  },
  {
    value: '99.9%',
    label: 'Uptime'
  },
  {
    value: '10+',
    label: 'Services'
  }];

  return (
    <section
      id="story"
      ref={sectionRef}
      className="story-section min-h-screen py-32 px-8 flex flex-col justify-center max-w-7xl mx-auto relative">
      
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-accent/30" />

      <div className="mb-24 text-center lg:text-left">
        <h2 className="story-title font-heading text-4xl md:text-6xl font-bold text-[#f0f0f0] mb-6 overflow-hidden">
          {'The Journey'.split(' ').map((word, i) =>
          <span key={i} className="inline-block mr-4">
              {word.split('').map((char, j) =>
            <span key={j} className="story-word inline-block">
                  {char}
                </span>
            )}
            </span>
          )}
        </h2>
        <motion.p
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.6,
            delay: 0.4
          }}
          className="text-muted font-mono text-sm md:text-base max-w-2xl">
          
          From first endpoint to production-grade architecture.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div
          ref={leftRef}
          className="story-left flex justify-center lg:justify-start">
          
          <svg
            className="svg-diagram w-full max-w-[400px] aspect-square"
            viewBox="0 0 400 400">
            
            <path
              className="diagram-path"
              d="M 200 80 L 100 200"
              stroke="rgba(29,158,117,0.5)"
              strokeWidth="2"
              strokeDasharray="5,5"
              fill="none" />
            
            <path
              className="diagram-path"
              d="M 200 80 L 300 200"
              stroke="rgba(29,158,117,0.5)"
              strokeWidth="2"
              strokeDasharray="5,5"
              fill="none" />
            
            <path
              className="diagram-path"
              d="M 100 200 L 200 320"
              stroke="rgba(29,158,117,0.5)"
              strokeWidth="2"
              strokeDasharray="5,5"
              fill="none" />
            
            <path
              className="diagram-path"
              d="M 300 200 L 200 320"
              stroke="rgba(29,158,117,0.5)"
              strokeWidth="2"
              strokeDasharray="5,5"
              fill="none" />
            
            <path
              className="diagram-path"
              d="M 100 200 L 300 200"
              stroke="rgba(29,158,117,0.5)"
              strokeWidth="2"
              strokeDasharray="5,5"
              fill="none" />
            

            <path
              className="diagram-path"
              d="M 200 80 L 200 200"
              stroke="rgba(29,158,117,0.5)"
              strokeWidth="2"
              strokeDasharray="5,5"
              fill="none" />
            
            <path
              className="diagram-path"
              d="M 200 200 L 200 320"
              stroke="rgba(29,158,117,0.5)"
              strokeWidth="2"
              strokeDasharray="5,5"
              fill="none" />
            
            <path
              className="diagram-path"
              d="M 300 200 L 350 100"
              stroke="rgba(29,158,117,0.5)"
              strokeWidth="2"
              strokeDasharray="5,5"
              fill="none" />
            
            <path
              className="diagram-path"
              d="M 100 200 L 50 100"
              stroke="rgba(29,158,117,0.5)"
              strokeWidth="2"
              strokeDasharray="5,5"
              fill="none" />
            

            <g className="diagram-node" transform="translate(200, 80)">
              <circle r="30" fill="#111111" stroke="#1d9e75" strokeWidth="2" />
              <text
                x="0"
                y="5"
                fill="#f0f0f0"
                fontSize="12"
                fontFamily="JetBrains Mono"
                textAnchor="middle">
                
                API
              </text>
            </g>
            <g className="diagram-node" transform="translate(100, 200)">
              <circle r="30" fill="#111111" stroke="#1d9e75" strokeWidth="2" />
              <text
                x="0"
                y="5"
                fill="#f0f0f0"
                fontSize="12"
                fontFamily="JetBrains Mono"
                textAnchor="middle">
                
                Auth
              </text>
            </g>
            <g className="diagram-node" transform="translate(300, 200)">
              <circle r="30" fill="#111111" stroke="#1d9e75" strokeWidth="2" />
              <text
                x="0"
                y="5"
                fill="#f0f0f0"
                fontSize="12"
                fontFamily="JetBrains Mono"
                textAnchor="middle">
                
                Cache
              </text>
            </g>
            <g className="diagram-node" transform="translate(200, 320)">
              <circle r="30" fill="#111111" stroke="#1d9e75" strokeWidth="2" />
              <text
                x="0"
                y="5"
                fill="#f0f0f0"
                fontSize="12"
                fontFamily="JetBrains Mono"
                textAnchor="middle">
                
                DB
              </text>
            </g>

            <g className="diagram-node" transform="translate(350, 100)">
              <circle r="25" fill="#111111" stroke="#1d9e75" strokeWidth="2" />
              <text
                x="0"
                y="4"
                fill="#f0f0f0"
                fontSize="10"
                fontFamily="JetBrains Mono"
                textAnchor="middle">
                
                MQ
              </text>
            </g>
            <g className="diagram-node" transform="translate(50, 100)">
              <circle r="25" fill="#111111" stroke="#1d9e75" strokeWidth="2" />
              <text
                x="0"
                y="4"
                fill="#f0f0f0"
                fontSize="10"
                fontFamily="JetBrains Mono"
                textAnchor="middle">
                
                Logs
              </text>
            </g>

            <g className="diagram-node" transform="translate(200, 200)">
              <circle r="20" fill="#1d9e75" opacity="0.2" />
              <circle r="10" fill="#1d9e75" />
            </g>
          </svg>
        </div>

        <div className="story-right flex flex-col gap-8">
          <div className="flex flex-col gap-6">
            {lines.map((line, index) =>
            <div key={index} className="overflow-hidden">
                <motion.div
                initial={{
                  y: '100%',
                  opacity: 0
                }}
                whileInView={{
                  y: 0,
                  opacity: 1
                }}
                viewport={{
                  once: true,
                  margin: '-50px'
                }}
                transition={{
                  duration: 0.7,
                  ease: [0.76, 0, 0.24, 1],
                  delay: index * 0.1
                }}
                className="text-lg md:text-xl text-[#f0f0f0]/80 font-body leading-relaxed">
                
                  {line}
                </motion.div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-white/10 mt-4">
            {stats.map((stat, i) =>
            <motion.div
              key={i}
              initial={{
                opacity: 0,
                scale: 0.9
              }}
              whileInView={{
                opacity: 1,
                scale: 1
              }}
              viewport={{
                once: true
              }}
              transition={{
                duration: 0.5,
                delay: 0.4 + i * 0.1
              }}
              className="bg-surface border border-white/5 rounded-xl p-4 flex flex-col items-center justify-center text-center">
              
                <div className="text-2xl font-heading font-bold text-accent mb-1">
                  {stat.value}
                </div>
                <div className="text-xs font-mono text-muted uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>);

}