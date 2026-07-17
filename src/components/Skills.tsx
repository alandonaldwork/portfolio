import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Database,
  Server,
  Terminal,
  Layers,
  Activity } from
'lucide-react';
import { useMediaQuery } from '../hooks/useMediaQuery';
const skills1 = [
'Java',
'JavaScript',
'SQL',
'Kotlin',
'Hibernate',
'Spring Boot',
'Angular',
'React'];

const skills2 = [
'PostgreSQL',
'MySQL',
'Redis',
'MongoDB',
'Cassandra',
'Microservices',
'Event Driven',
'Serverless',
'MVC',
'DDD'];

const skills3 = [
'Docker',
'Kubernetes',
'AWS',
'Jenkins',
'Grafana',
'Zipkin',
'OpenTelemetry',
'ELK',
'Prometheus', 'SonarQube', 'Kafka', 'RabbitMQ', 'gRPC'];

const SkillPill = ({ children }: {children: React.ReactNode;}) =>
<span className="border border-white/10 text-muted text-sm px-4 py-1.5 rounded-full font-mono hover:border-accent hover:text-accent transition-colors duration-300 cursor-default">
    {children}
  </span>;

const FlipCard = ({ icon: Icon, title, tools, index }: any) => {
  const isMobile = useMediaQuery('(max-width: 768px)');
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
        rotateX: 15
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        rotateX: 0
      }}
      viewport={{
        once: true,
        margin: '-80px'
      }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.76, 0, 0.24, 1]
      }}
      className="relative h-56 w-full [perspective:1000px] cursor-pointer group"
      data-cursor="hover"
      onClick={(e) => {
        if (isMobile) {
          e.currentTarget.
          querySelector('.inner-card')?.
          classList.toggle('[transform:rotateY(180deg)]');
        }
      }}>
      
      <div
        className={`inner-card w-full h-full transition-transform duration-700 [transform-style:preserve-3d] ${!isMobile ? 'group-hover:[transform:rotateY(180deg)]' : ''}`}>
        
        <div className="absolute inset-0 [backface-visibility:hidden] bg-surface rounded-xl border border-white/5 flex flex-col items-center justify-center gap-4">
          <Icon size={40} className="text-accent" />
          <h3 className="font-heading text-lg text-[#f0f0f0]">{title}</h3>
        </div>
        <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] bg-surface-2 rounded-xl border border-accent/20 p-6 flex flex-col justify-center items-center text-center">
          <ul className="font-mono text-sm text-accent space-y-3 w-full">
            {tools.map((tool: any, i: number) =>
            <li key={i} className="flex flex-col items-center gap-1.5 w-full">
                <span>{tool.name}</span>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, j) =>
                <div
                  key={j}
                  className={`w-1.5 h-1.5 rounded-full ${j < tool.level ? 'bg-accent' : 'bg-white/10'}`} />

                )}
                </div>
              </li>
            )}
          </ul>
        </div>
      </div>
    </motion.div>);

};
export function Skills() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let interval: NodeJS.Timeout;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && titleRef.current) {
          let iteration = 0;
          const originalText = titleRef.current.dataset.value || 'The Arsenal';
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
  const cards = [
  {
    icon: Code2,
    title: 'Languages',
    tools: [
    {
      name: 'Java',
      level: 5
    },
    {
      name: 'JavaScript',
      level: 5
    },
    {
      name: 'SQL',
      level: 4
    },
    {
      name: 'Kotlin',
      level: 3
    }]
  },
  {
    icon: Layers,
    title: 'Frameworks',
    tools: [
    {
      name: 'Spring Boot',
      level: 5
    },
    {
      name: 'Hibernate',
      level: 5
    },
    {
      name: 'Angular',
      level: 4
    },
    {
      name: 'React',
      level: 3
    }]
  },
  {
    icon: Database,
    title: 'Databases',
    tools: [
    {
      name: 'PostgreSQL',
      level: 5
    },
    {
      name: 'MySQL',
      level: 4
    },
    {
      name: 'MongoDB / Cassandra',
      level: 3
    },
    {
      name: 'Redis',
      level: 4
    }]
  },
  {
    icon: Server,
    title: 'Architecture',
    tools: [
    {
      name: 'Microservices',
      level: 5
    },
    {
      name: 'Event Driven',
      level: 5
    },
    {
      name: 'Serverless / MVC',
      level: 4
    },
    {
      name: 'Domain Driven Design',
      level: 4
    }]
  },
  {
    icon: Terminal,
    title: 'DevOps',
    tools: [
    {
      name: 'Docker',
      level: 4
    },
    {
      name: 'AWS',
      level: 4
    },
    {
      name: 'Kubernetes',
      level: 3
    },
    {
      name: 'Jenkins',
      level: 3
    }]
  },
  {
    icon: Activity,
    title: 'Monitoring',
    tools: [
    {
      name: 'Grafana',
      level: 4
    },
    {
      name: 'ELK / Prometheus',
      level: 4
    },
    {
      name: 'Zipkin / OpenTelemetry',
      level: 3
    }]
  }];

  const practices = [
  'Clean Code',
  'SOLID Principles',
  'TDD',
  '12-Factor App',
  'CI/CD',
  'Agile/Scrum'];

  return (
    <section
      id="arsenal"
      className="min-h-screen py-32 overflow-hidden bg-[#0a0a0a]">
      
      <div className="max-w-7xl mx-auto px-6 mb-20">
        <h2
          ref={titleRef}
          data-value="The Arsenal"
          className="font-heading text-4xl md:text-6xl font-bold text-[#f0f0f0] font-mono uppercase tracking-widest mb-6">
          
          The Arsenal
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
          
          Building resilient, scalable backend systems with battle-tested tools.
        </motion.p>
      </div>

      <div className="mb-24 space-y-8 group">
        <div className="flex gap-4 animate-marquee whitespace-nowrap group-hover:[animation-play-state:paused]">
          {[...skills1, ...skills1, ...skills1].map((s, i) =>
          <SkillPill key={i}>{s}</SkillPill>
          )}
        </div>
        <div className="flex gap-4 animate-marquee-reverse whitespace-nowrap group-hover:[animation-play-state:paused] ml-[-50%]">
          {[...skills2, ...skills2, ...skills2].map((s, i) =>
          <SkillPill key={i}>{s}</SkillPill>
          )}
        </div>
        <div className="flex gap-4 animate-marquee whitespace-nowrap group-hover:[animation-play-state:paused] ml-[-25%]">
          {[...skills3, ...skills3, ...skills3].map((s, i) =>
          <SkillPill key={i}>{s}</SkillPill>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-24">
          {cards.map((card, index) =>
          <FlipCard key={index} {...card} index={index} />
          )}
        </div>

        <div className="flex flex-col items-center">
          <motion.h3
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
            className="font-mono text-accent text-sm uppercase tracking-widest mb-8">
            
            Certifications & Practices
          </motion.h3>

          <div className="flex flex-wrap justify-center gap-4 max-w-4xl">
            {practices.map((practice, i) =>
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
                duration: 0.4,
                delay: i * 0.1
              }}
              className="px-6 py-3 rounded-xl border border-white/10 bg-surface text-[#f0f0f0] font-heading text-sm md:text-base hover:border-accent/50 hover:bg-surface-2 transition-all duration-300">
              
                {practice}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>);

}