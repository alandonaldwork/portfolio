import React, { useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { useGSAP } from '../hooks/useGSAP';
gsap.registerPlugin(ScrollTrigger);
export function Origin() {
  const containerRef = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (!containerRef.current)
    return;
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: '+=400%',
        pin: true,
        scrub: 1
      }
    });
    // Phase 1: The Beginning
    tl.to('.phase-1', { opacity: 1, y: 0, duration: 1 }).
    to('.phase-1', { opacity: 0, y: -50, duration: 1 }, '+=0.5');
    // Phase 2: The Evolution
    tl.to('.phase-2', { opacity: 1, y: 0, duration: 1 }).
    to('.phase-2', { opacity: 0, y: -50, duration: 1 }, '+=0.5');
    // Phase 3: The Architect
    tl.to('.phase-3', { opacity: 1, y: 0, duration: 1 }).
    to('.phase-3', { opacity: 0, y: -50, duration: 1 }, '+=0.5');
    // Background Glow Animation
    tl.to('.origin-bg-glow', { scale: 1.5, opacity: 0.3, duration: 3 }, 0).
    to('.origin-bg-glow', { scale: 2, opacity: 0, duration: 3 }, 3);
  }, []);
  return <section ref={containerRef} className="relative h-screen w-full bg-[#0a0a0a] overflow-hidden">
      {/* Background Glow */}
      <div className="origin-bg-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] bg-accent/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative w-full h-full max-w-5xl mx-auto flex items-center justify-center px-6">
        
        {/* Phase 1 */}
        <div className="phase-1 absolute flex flex-col items-center w-full opacity-0 translate-y-12">
          <h3 className="text-2xl md:text-4xl lg:text-5xl font-heading font-bold text-[#f0f0f0] mb-8 text-center tracking-tight">
            It started with a simple <span className="text-accent">print statement.</span>
          </h3>
          <div className="w-full max-w-2xl bg-[#0d0d0d] border border-white/10 rounded-xl p-6 md:p-8 font-mono text-sm md:text-base shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50" />
            <div className="flex gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
            </div>
            <div className="text-white/80 leading-relaxed">
              <span className="text-accent-2">class</span> <span className="text-[#f0f0f0]">Origin</span> {'{'}<br />
              &nbsp;&nbsp;<span className="text-accent-2">public static void</span> <span className="text-[#f0f0f0]">main</span>(String[] args) {'{'}<br />
              &nbsp;&nbsp;&nbsp;&nbsp;System.<span className="text-accent-2">out</span>.println(<span className="text-green-400">"Hello, World."</span>);<br />
              &nbsp;&nbsp;{'}'}<br />
              {'}'}
            </div>
          </div>
        </div>

        {/* Phase 2 */}
        <div className="phase-2 absolute flex flex-col items-center w-full opacity-0 translate-y-12">
          <h3 className="text-2xl md:text-4xl lg:text-5xl font-heading font-bold text-[#f0f0f0] mb-8 text-center tracking-tight">
            Curiosity evolved into <span className="text-accent-2">complexity.</span>
          </h3>
          <div className="w-full max-w-2xl bg-[#0d0d0d] border border-white/10 rounded-xl p-6 md:p-8 font-mono text-sm md:text-base shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent-2 to-transparent opacity-50" />
            <div className="flex gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
            </div>
            <div className="text-white/80 leading-relaxed">
              <span className="text-yellow-400">@RestController</span><br />
              <span className="text-yellow-400">@RequestMapping</span>(<span className="text-green-400">"/api/v1"</span>)<br />
              <span className="text-accent-2">public class</span> <span className="text-[#f0f0f0]">JourneyController</span> {'{'}<br />
              <br />
              &nbsp;&nbsp;<span className="text-yellow-400">@GetMapping</span>(<span className="text-green-400">"/build"</span>)<br />
              &nbsp;&nbsp;<span className="text-accent-2">public</span> ResponseEntity&lt;System&gt; <span className="text-[#f0f0f0]">create</span>() {'{'}<br />
              &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-accent-2">return</span> service.buildRobustBackend();<br />
              &nbsp;&nbsp;{'}'}<br />
              {'}'}
            </div>
          </div>
        </div>

        {/* Phase 3 */}
        <div className="phase-3 absolute flex flex-col items-center w-full opacity-0 translate-y-12">
          <h3 className="text-2xl md:text-4xl lg:text-5xl font-heading font-bold text-[#f0f0f0] mb-8 text-center tracking-tight">
            Now, I architect systems that <span className="text-accent">scale.</span>
          </h3>
          <div className="w-full max-w-2xl bg-[#0d0d0d] border border-white/10 rounded-xl p-6 md:p-8 font-mono text-sm md:text-base shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50" />
            <div className="flex gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
            </div>
            <div className="text-white/80 leading-relaxed">
              <span className="text-muted">// Decoupled async event processing</span><br />
              <span className="text-yellow-400">@KafkaListener</span>(topics = <span className="text-green-400">"order-events"</span>)<br />
              <span className="text-accent-2">public void</span> <span className="text-[#f0f0f0]">processEvent</span>(Event event) {'{'}<br />
              &nbsp;&nbsp;log.info(<span className="text-green-400">"Processing at 10k req/sec..."</span>);<br />
              &nbsp;&nbsp;cache.invalidate(event.getKey());<br />
              &nbsp;&nbsp;repository.save(event.toEntity());<br />
              {'}'}
            </div>
          </div>
        </div>

      </div>
    </section>;
}