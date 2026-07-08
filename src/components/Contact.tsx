import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Mail, Phone, Linkedin } from 'lucide-react';
const TiltCard = ({ icon: Icon, label, value, onClick, delay }: any) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['10deg', '-10deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg']);
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };
  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };
  return (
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
        ease: [0.34, 1.56, 0.64, 1],
        delay
      }}
      viewport={{
        once: true
      }}
      style={{
        perspective: 1000
      }}
      className="w-full">

      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d'
        }}
        className="bg-surface border border-white/10 rounded-2xl p-8 hover:border-accent/40 transition-colors duration-300 cursor-pointer flex flex-col items-center text-center gap-4 h-full"
        data-cursor="hover">

        <div
          style={{
            transform: 'translateZ(50px)'
          }}>

          <Icon size={32} className="text-accent mb-2" />
        </div>
        <div
          style={{
            transform: 'translateZ(30px)'
          }}>

          <div className="text-xs font-mono text-muted uppercase tracking-widest mb-2">
            {label}
          </div>
          <div className="text-[#f0f0f0] font-medium truncate w-full max-w-[200px] md:max-w-none">
            {value}
          </div>
        </div>
      </motion.div>
    </motion.div>);

};
export function Contact() {
  const titleWords = "Let's Build Something".split(' ');
  return (
    <section
      id="contact"
      className="min-h-screen py-32 px-6 flex flex-col items-center justify-center bg-[#0a0a0a]">

      <div className="text-center mb-16">
        <h2 className="font-heading text-[clamp(36px,6vw,72px)] font-bold text-[#f0f0f0] flex flex-wrap justify-center gap-4 mb-6">
          {titleWords.map((word, i) =>
            <motion.div
              key={i}
              initial={{
                y: -80,
                opacity: 0
              }}
              whileInView={{
                y: 0,
                opacity: 1
              }}
              transition={{
                type: 'spring',
                stiffness: 120,
                damping: 10,
                delay: i * 0.15
              }}
              viewport={{
                once: true
              }}>

              {word}
            </motion.div>
          )}
        </h2>

        <motion.p
          initial={{
            opacity: 0
          }}
          whileInView={{
            opacity: 1
          }}
          transition={{
            duration: 1,
            delay: 0.6
          }}
          viewport={{
            once: true
          }}
          className="text-muted font-mono">

          Chennai, Tamil Nadu · Open to opportunities
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl mx-auto">
        <TiltCard
          icon={Mail}
          label="Email"
          value="alandonaldwork04@gmail.com"
          onClick={() =>
            window.location.href = 'mailto:alandonaldwork04@gmail.com'
          }
          delay={0.2} />

        {/* <TiltCard
          icon={Phone}
          label="Phone"
          value="9344210732"
          onClick={() => window.location.href = 'tel:9344210732'}
          delay={0.4} /> */}

        <TiltCard
          icon={Linkedin}
          label="LinkedIn"
          value="linkedin.com/in/alan-donald"
          onClick={() =>
            window.open(
              'https://linkedin.com/in/alan-donald-84873323a',
              '_blank'
            )
          }
          delay={0.6} />

      </div>
    </section>);

}
