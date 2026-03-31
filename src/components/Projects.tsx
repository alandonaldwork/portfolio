import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { useGSAP } from '../hooks/useGSAP';
import { useMediaQuery } from '../hooks/useMediaQuery';
gsap.registerPlugin(ScrollTrigger);
const projects = [
  {
    num: '01',
    title: 'Fridex Insurance System',
    date: 'Aug 2023 – Sept 2024',
    bg: '#080f1a',
    tech: ['Java', 'Spring Boot', 'Hibernate', 'PostgreSQL', 'JPA'],
    achievements: [
      '"25+ endpoints" secured (JWT + Spring Security, RBAC)',
      '"35% faster" API response (Redis + query tuning)',
      '"40+ violations" resolved (SonarQube, clean code)',
      '"Single session" enforcement (Redis-backed invalidation)']

  },
  {
    num: '02',
    title: 'Mentaurant Restaurant System',
    date: 'Oct 2023 – Jan 2024',
    bg: '#080f0e',
    tech: ['Spring Boot', 'PostgreSQL', 'Redis', 'Docker', 'Kafka'],
    achievements: [
      '"3 services" independently deployed (Restaurant, Users, Orders)',
      '"Kafka choreography" — decoupled, resilient async architecture',
      '"40% DB load" reduction (Redis: 180ms → 80ms lookup)',
      '"Full observability" — Grafana + Loki + Zipkin stack']

  },
  {
    num: '03',
    title: 'Medisap Healthcare + Insurance',
    date: 'Jan 2024 – Present',
    bg: '#0f0808',
    tech: ['Spring Boot', 'PostgreSQL', 'Docker', 'Redis'],
    achievements: [
      '"3-tier auth" — Patient, Doctor, Insurer (20+ endpoints)',
      '"100 req/min" rate limiting (Bucket4j + Redis)',
      '"200ms faster" per call (@Async + CompletableFuture)',
      '"AWS EC2" deployment with Jenkins CI/CD pipeline']

  }];

export function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const isMobile = useMediaQuery('(max-width: 768px)');
  useEffect(() => {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let interval: NodeJS.Timeout;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && titleRef.current) {
          let iteration = 0;
          const originalText = titleRef.current.dataset.value || 'The Work';
          clearInterval(interval);
          interval = setInterval(() => {
            if (!titleRef.current) return;
            titleRef.current.innerText = originalText.
              split('').
              map((letter, index) => {
                if (index < iteration) return originalText[index];
                return letters[Math.floor(Math.random() * 26)];
              }).
              join('');
            if (iteration >= originalText.length) {
              clearInterval(interval);
            }
            iteration += 1 / 3;
          }, 30);
          observer.disconnect();
        }
      },
      {
        threshold: 0.5
      }
    );
    if (titleRef.current) observer.observe(titleRef.current);
    return () => {
      clearInterval(interval);
      observer.disconnect();
    };
  }, []);
  useGSAP(() => {
    if (isMobile || !trackRef.current || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      const tween = gsap.to(trackRef.current, {
        x: () => -(trackRef.current!.offsetWidth - window.innerWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          end: () => '+=' + trackRef.current!.offsetWidth,
          invalidateOnRefresh: true
        }
      });
      projects.forEach((_, i) => {
        const scene = `.scene-${i}`;
        gsap.from(`${scene} .achievement-item`, {
          x: 80,
          opacity: 0,
          stagger: 0.15,
          scrollTrigger: {
            trigger: scene,
            containerAnimation: tween,
            start: 'left center',
            toggleActions: 'play none none reverse'
          }
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [isMobile]);
  if (isMobile) {
    return (
      <section id="work" className="py-32 px-6 bg-[#0a0a0a]">
        <h2
          ref={titleRef}
          data-value="The Work"
          className="font-heading text-4xl font-bold text-[#f0f0f0] mb-16 font-mono uppercase tracking-widest">

          The Work
        </h2>
        <div className="flex flex-col gap-12">
          {projects.map((p, i) =>
            <div
              key={i}
              className="rounded-2xl p-8 border border-white/10"
              style={{
                backgroundColor: p.bg
              }}>

              <div className="text-6xl font-heading font-bold text-white/10 mb-4">
                {p.num}
              </div>
              <h3 className="text-2xl font-heading text-[#f0f0f0] mb-2">
                {p.title}
              </h3>
              <div className="text-xs font-mono text-muted mb-6">{p.date}</div>
              <div className="flex flex-wrap gap-2 mb-8">
                {p.tech.map((t, j) =>
                  <span
                    key={j}
                    className="text-[10px] font-mono border border-white/20 text-white/60 px-2 py-1 rounded-full">

                    {t}
                  </span>
                )}
              </div>
              <div className="space-y-4">
                {p.achievements.map((a, j) => {
                  const parts = a.split('"');
                  return (
                    <div key={j} className="text-sm text-white/80">
                      <span className="text-accent font-bold">{parts[1]}</span>
                      {parts[2]}
                    </div>);

                })}
              </div>
            </div>
          )}
        </div>
      </section>);

  }
  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0a0a0a]">

      <div className="absolute top-16 left-16 z-10">
        <h2
          ref={titleRef}
          data-value="The Work"
          className="font-heading text-4xl font-bold text-[#f0f0f0] font-mono uppercase tracking-widest mix-blend-difference">

          The Work
        </h2>
      </div>

      <div ref={trackRef} className="flex w-[300vw] h-screen">
        {projects.map((p, i) =>
          <div
            key={i}
            className={`scene-${i} w-screen h-screen flex items-center justify-center px-16 relative`}
            style={{
              backgroundColor: p.bg
            }}>

            <div className="max-w-7xl w-full grid grid-cols-12 gap-8 items-center">
              <div className="col-span-3">
                <div className="text-[160px] font-heading font-bold text-white/5 select-none leading-none">
                  {p.num}
                </div>
              </div>

              <div className="col-span-5">
                <h3 className="text-4xl lg:text-5xl font-heading text-[#f0f0f0] mb-4">
                  {p.title}
                </h3>
                <div className="text-sm font-mono text-muted mb-8">
                  {p.date}
                </div>
                <div className="flex flex-wrap gap-3">
                  {p.tech.map((t, j) =>
                    <motion.span
                      key={j}
                      initial={{
                        scale: 0,
                        opacity: 0
                      }}
                      whileInView={{
                        scale: 1,
                        opacity: 1
                      }}
                      viewport={{
                        once: false,
                        margin: '-100px'
                      }}
                      transition={{
                        delay: j * 0.1
                      }}
                      className="text-xs font-mono border border-white/20 text-white/80 px-3 py-1.5 rounded-full">

                      {t}
                    </motion.span>
                  )}
                </div>
              </div>

              <div className="col-span-4 space-y-6">
                {p.achievements.map((a, j) => {
                  const parts = a.split('"');
                  return (
                    <div
                      key={j}
                      className="achievement-item text-base text-white/80 border-l border-white/10 pl-4">

                      <span className="text-accent font-bold">{parts[1]}</span>
                      {parts[2]}
                    </div>);

                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>);

}