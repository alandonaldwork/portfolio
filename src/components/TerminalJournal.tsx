import React, { useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { useGSAP } from '../hooks/useGSAP';

gsap.registerPlugin(ScrollTrigger);

const logEntries = [
  { date: '2023.08.07', tag: 'JOIN', text: 'Started at Revolite. Real-world systems. Real-world pressure.' },
  { date: '2024.01.15', tag: 'SCALE', text: 'Optimized a query from 12s to 200ms. Database indexing is an art.' },
  { date: '2024.06.10', tag: 'ARCH', text: 'Designed my first microservice architecture. Kafka changed everything.' },
  { date: '2024.11.20', tag: 'SHIP', text: 'First production deployment. Watched the logs at 2AM.' },
  { date: '2025.01.07', tag: 'EVOLVE', text: "I don't just write code anymore. I architect systems built to outlast me." },
];

const tagColors: Record<string, string> = {
  INIT: '#1d9e75',
  LEARN: '#378add',
  FAIL: '#e05252',
  BUILD: '#1d9e75',
  GROW: '#a78bfa',
  DOUBT: '#f59e0b',
  SHIP: '#1d9e75',
  SCALE: '#378add',
  JOIN: '#1d9e75',
  ARCH: '#378add',
  LEAD: '#a78bfa',
  EVOLVE: '#1d9e75',
};

export function TerminalJournal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current || !terminalRef.current) return;

    const lines = gsap.utils.toArray<HTMLElement>('.journal-line');
    const cursors = gsap.utils.toArray<HTMLElement>('.journal-cursor');
    const glows = gsap.utils.toArray<HTMLElement>('.journal-line-glow');
    const textReveals = gsap.utils.toArray<HTMLElement>('.journal-text-mask');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: `+=${lines.length * 300}%`,
        pin: true,
        scrub: 0.8,
      },
    });

    // Fade in the terminal window
    tl.from(terminalRef.current, {
      opacity: 0,
      y: 40,
      scale: 0.96,
      duration: 0.5,
    });

    // Fade in the header lines
    tl.from('.terminal-header-line', {
      opacity: 0,
      x: -20,
      stagger: 0.15,
      duration: 0.3,
    }, '+=0.1');

    lines.forEach((line, i) => {
      const cursor = cursors[i];
      const glow = glows[i];
      const textMask = textReveals[i];

      // Make line visible
      tl.to(line, {
        opacity: 1,
        y: 0,
        duration: 0.15,
      });

      // Activate glow on this line
      tl.to(glow, {
        opacity: 1,
        duration: 0.1,
      }, '<');

      // Type the text by expanding the mask
      tl.to(textMask, {
        clipPath: 'inset(0 0% 0 0)',
        duration: 1.2,
        ease: 'none',
      });

      // Show cursor blinking during typing
      tl.to(cursor, {
        opacity: 1,
        duration: 0.05,
      }, '<');

      // After typing is done, hide cursor and dim glow
      tl.to(cursor, {
        opacity: 0,
        duration: 0.1,
      });

      tl.to(glow, {
        opacity: 0,
        duration: 0.2,
      }, '<');

      // Slight pause between lines
      if (i < lines.length - 1) {
        tl.to({}, { duration: 0.15 });
      }
    });

    // Final cursor stays visible on last line
    if (cursors.length > 0) {
      tl.to(cursors[cursors.length - 1], {
        opacity: 1,
        duration: 0.1,
      });
      tl.to(glows[glows.length - 1], {
        opacity: 1,
        duration: 0.1,
      }, '<');
    }

    // Hold at the end briefly
    tl.to({}, { duration: 0.5 });
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full bg-[#0a0a0a] overflow-hidden flex items-center justify-center px-4 md:px-6"
    >
      {/* Background scanlines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.05) 2px, rgba(255,255,255,0.05) 4px)',
        }}
      />

      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] bg-[#1d9e75]/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Terminal Window */}
      <div
        ref={terminalRef}
        className="relative w-full max-w-4xl rounded-xl overflow-hidden shadow-2xl"
        style={{
          boxShadow: '0 0 80px rgba(29, 158, 117, 0.06), 0 25px 60px rgba(0, 0, 0, 0.6)',
        }}
      >
        {/* Terminal Title Bar */}
        <div className="flex items-center justify-between px-5 py-3 bg-[#0d0d0d] border-b border-white/5">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-[#ff5f57]/80 border border-[#ff5f57]/40" />
            <div className="w-3 h-3 rounded-full bg-[#febc2e]/80 border border-[#febc2e]/40" />
            <div className="w-3 h-3 rounded-full bg-[#28c840]/80 border border-[#28c840]/40" />
          </div>
          <span className="font-mono text-[11px] text-white/20 tracking-wider">
            ~/developer/journal.log
          </span>
          <div className="w-12" />
        </div>

        {/* Terminal Body */}
        <div className="bg-[#080808] border border-white/[0.04] border-t-0 rounded-b-xl p-5 md:p-8 font-mono text-sm md:text-[13px] leading-relaxed overflow-hidden max-h-[70vh] md:max-h-[75vh]">
          {/* Header Lines */}
          <div className="mb-6 space-y-1">
            <div className="terminal-header-line text-white/15 text-[11px]">
              ╔══════════════════════════════════════════════════════╗
            </div>
            <div className="terminal-header-line text-white/15 text-[11px]">
              ║&nbsp;&nbsp;DEVELOPER JOURNAL — CAPTAIN'S LOG&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;║
            </div>
            <div className="terminal-header-line text-white/15 text-[11px]">
              ║&nbsp;&nbsp;Author: alan.donald&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;║
            </div>
            <div className="terminal-header-line text-white/15 text-[11px]">
              ╚══════════════════════════════════════════════════════╝
            </div>
            <div className="terminal-header-line text-white/10 text-[11px] mt-2">
              ─────────────────────────────────────────────────────────
            </div>
          </div>

          {/* Log Entries */}
          <div className="space-y-[6px]">
            {logEntries.map((entry, i) => (
              <div
                key={i}
                className="journal-line relative opacity-0 translate-y-2 py-[2px]"
              >
                {/* Active line glow */}
                <div
                  className="journal-line-glow absolute -inset-x-3 -inset-y-[2px] rounded opacity-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(29,158,117,0.08) 0%, rgba(29,158,117,0.03) 50%, transparent 100%)',
                    borderLeft: '2px solid rgba(29, 158, 117, 0.4)',
                  }}
                />

                {/* Text content with clip-path mask for typing effect */}
                <div
                  className="journal-text-mask relative flex flex-wrap md:flex-nowrap items-start gap-x-2"
                  style={{ clipPath: 'inset(0 100% 0 0)' }}
                >
                  {/* Timestamp */}
                  <span className="text-white/20 shrink-0 text-[11px] md:text-[13px]">
                    [{entry.date}]
                  </span>

                  {/* Tag */}
                  <span
                    className="shrink-0 font-semibold text-[11px] md:text-[13px]"
                    style={{ color: tagColors[entry.tag] || '#1d9e75' }}
                  >
                    {entry.tag}
                  </span>

                  {/* Separator */}
                  <span className="text-white/10 hidden md:inline">→</span>

                  {/* Log text */}
                  <span className="text-white/60 text-[11px] md:text-[13px]">
                    {entry.text}
                  </span>
                </div>

                {/* Blinking cursor */}
                <span
                  className="journal-cursor absolute right-0 top-1/2 -translate-y-1/2 opacity-0"
                  style={{
                    width: '7px',
                    height: '16px',
                    backgroundColor: '#1d9e75',
                    display: 'inline-block',
                    animation: 'terminal-blink 1s step-end infinite',
                    boxShadow: '0 0 8px rgba(29, 158, 117, 0.6)',
                  }}
                />
              </div>
            ))}
          </div>

          {/* Bottom prompt */}
          <div className="mt-6 flex items-center gap-2 text-[11px]">
            <span className="text-[#1d9e75]/40">❯</span>
            <span className="text-white/10">The journey continues...</span>
            <span
              className="inline-block w-[7px] h-[14px] bg-[#1d9e75]/40"
              style={{ animation: 'terminal-blink 1s step-end infinite' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
