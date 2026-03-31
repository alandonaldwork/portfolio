import React from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '../hooks/useGSAP';
import { useMediaQuery } from '../hooks/useMediaQuery';
gsap.registerPlugin(ScrollTrigger);
export function Experience() {
  const isMobile = useMediaQuery('(max-width: 768px)');
  useGSAP(() => {
    if (isMobile) return;
    gsap.to('.timeline-line', {
      width: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: '.timeline',
        start: 'top 60%',
        end: 'bottom 60%',
        scrub: 1
      }
    });
    gsap.from('.timeline-node', {
      scale: 0,
      ease: 'back.out(2)',
      stagger: 0.2,
      scrollTrigger: {
        trigger: '.timeline',
        start: 'top 50%'
      }
    });
    gsap.from('.milestone-card-odd', {
      x: -80,
      opacity: 0,
      stagger: 0.2,
      scrollTrigger: {
        trigger: '.timeline',
        start: 'top 50%'
      }
    });
    gsap.from('.milestone-card-even', {
      x: 80,
      opacity: 0,
      stagger: 0.2,
      scrollTrigger: {
        trigger: '.timeline',
        start: 'top 50%'
      }
    });
  }, [isMobile]);
  const milestones = [
    {
      metric: '99.9%',
      label: 'Uptime',
      desc: 'Spring Boot systems with JPA optimization — 40% DB response time reduction'
    },
    {
      metric: '30%',
      label: 'Latency cut',
      desc: 'Hybrid REST + gRPC + GraphQL API layer for complex data queries'
    },
    {
      metric: '5+',
      label: 'Services',
      desc: 'Spring Cloud microservices with Eureka registry and API Gateway'
    },
    {
      metric: 'Async',
      label: 'Event pipelines',
      desc: 'Kafka + RabbitMQ decoupled pipelines for high-throughput processing'
    }];

  return (
    <section
      id="experience"
      className="min-h-screen py-32 px-6 max-w-7xl mx-auto">

      <motion.h2
        initial={{
          rotateY: -90,
          opacity: 0,
          transformOrigin: 'right center'
        }}
        whileInView={{
          rotateY: 0,
          opacity: 1
        }}
        transition={{
          duration: 0.8,
          ease: [0.76, 0, 0.24, 1]
        }}
        viewport={{
          once: true
        }}
        className="font-heading text-4xl md:text-6xl font-bold text-[#f0f0f0] mb-6">

        Chapter One
      </motion.h2>

      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        whileInView={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 0.6,
          delay: 0.3
        }}
        viewport={{
          once: true
        }}
        className="text-muted font-mono text-sm md:text-base mb-24">

        Revolite Infotech Private Limited · Chennai · Aug 2023 – Present
      </motion.div>

      {isMobile ?
        <div className="flex flex-col gap-8 relative before:absolute before:inset-y-0 before:left-[15px] before:w-[2px] before:bg-white/10">
          {milestones.map((m, i) =>
            <motion.div
              key={i}
              initial={{
                opacity: 0,
                x: -20
              }}
              whileInView={{
                opacity: 1,
                x: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                delay: i * 0.1
              }}
              className="relative pl-12">

              <div className="absolute left-0 top-6 w-8 h-8 -translate-x-[2px] -translate-y-1/2 rounded-full bg-surface border-2 border-accent flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-accent" />
              </div>
              <div className="bg-surface border-l-2 border-accent rounded-r-xl p-5 w-full">
                <div className="text-4xl font-heading font-bold text-accent">
                  {m.metric}
                </div>
                <div className="text-xs font-mono text-muted uppercase tracking-widest mt-1">
                  {m.label}
                </div>
                <div className="text-sm text-[#f0f0f0]/70 mt-3 leading-relaxed">
                  {m.desc}
                </div>
              </div>
            </motion.div>
          )}
        </div> :

        <div className="timeline relative w-full py-32 h-[400px]">
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/10 -translate-y-1/2" />
          <div className="timeline-line absolute top-1/2 left-0 w-0 h-[1px] bg-accent -translate-y-1/2" />

          {milestones.map((m, i) => {
            const leftPos = `${12.5 + i * 25}%`;
            const isTop = i % 2 === 0;
            return (
              <div
                key={i}
                className="absolute top-1/2 -translate-y-1/2"
                style={{
                  left: leftPos
                }}>

                <div className="timeline-node relative w-4 h-4 bg-accent rounded-full -translate-x-1/2 z-10 shadow-[0_0_15px_rgba(29,158,117,0.5)]" />

                <div
                  className={`absolute left-1/2 -translate-x-1/2 w-px bg-white/10 ${isTop ? 'bottom-full h-16' : 'top-full h-16'}`} />


                <div
                  className={`absolute left-1/2 -translate-x-1/2 ${isTop ? 'bottom-[calc(100%+4rem)]' : 'top-[calc(100%+4rem)]'} ${isTop ? 'milestone-card-odd' : 'milestone-card-even'}`}>

                  <div className="bg-surface border-l-2 border-accent rounded-r-xl p-5 w-56 shadow-xl">
                    <div className="text-4xl font-heading font-bold text-accent">
                      {m.metric}
                    </div>
                    <div className="text-xs font-mono text-muted uppercase tracking-widest mt-1">
                      {m.label}
                    </div>
                    <div className="text-sm text-[#f0f0f0]/70 mt-3 leading-relaxed">
                      {m.desc}
                    </div>
                  </div>
                </div>
              </div>);

          })}
        </div>
      }
    </section>);

}