import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronDown, Github, Linkedin } from 'lucide-react';
import HeroThreadsCanvas from './HeroThreadsCanvas';
import MagneticButton from './MagneticButton';

// Replace Portfolio/public/portrait.png anytime to swap the hero portrait asset.
const PORTRAIT_SRC = '/portrait.png';

const SOCIAL_LINKS = [
  {
    href: 'https://github.com/webermayank',
    label: 'GitHub',
    icon: Github,
  },
  {
    href: 'https://www.linkedin.com/in/mayank-kumar-verma-17a5b72a2/',
    label: 'LinkedIn',
    icon: Linkedin,
  },
];

const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [interactiveEnabled, setInteractiveEnabled] = useState(false);

  // Spring-driven spotlight coordinates
  const rawSpotX = useMotionValue(0);
  const rawSpotY = useMotionValue(0);
  const spotX = useSpring(rawSpotX, { stiffness: 120, damping: 20, mass: 0.8 });
  const spotY = useSpring(rawSpotY, { stiffness: 120, damping: 20, mass: 0.8 });
  const [spotVisible, setSpotVisible] = useState(false);

  // Normalized pointer coordinates (-0.5 to 0.5) for max 4deg portrait tilt
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const springNormX = useSpring(normX, { stiffness: 140, damping: 18, mass: 0.9 });
  const springNormY = useSpring(normY, { stiffness: 140, damping: 18, mass: 0.9 });

  const portraitRotateY = useTransform(springNormX, [-0.5, 0.5], [-4, 4]);
  const portraitRotateX = useTransform(springNormY, [-0.5, 0.5], [4, -4]);
  const portraitShiftX = useTransform(springNormX, [-0.5, 0.5], [-8, 8]);
  const portraitShiftY = useTransform(springNormY, [-0.5, 0.5], [-5, 5]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    setInteractiveEnabled(!prefersReduced && !isTouch);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!interactiveEnabled || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    rawSpotX.set(x);
    rawSpotY.set(y);
    setSpotVisible(true);

    normX.set(x / rect.width - 0.5);
    normY.set(y / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    setSpotVisible(false);
    normX.set(0);
    normY.set(0);
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-[100svh] flex flex-col justify-between bg-[#0D0F12] overflow-hidden"
    >
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 hero-grid opacity-80 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_85%)]"
      />

      {/* Ambient lime lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 z-0 h-[420px] w-[420px] rounded-full bg-[#BAF85B]/[0.06] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-[6%] z-0 h-[420px] w-[420px] sm:h-[520px] sm:w-[520px] rounded-full bg-[#BAF85B]/[0.075] blur-[130px]"
      />

      {/* Soft film grain texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] hero-grain opacity-[0.045] mix-blend-overlay"
      />

      {/* Spring-based cursor spotlight */}
      {interactiveEnabled && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-[1] h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-500 will-change-transform"
          style={{
            x: spotX,
            y: spotY,
            opacity: spotVisible ? 1 : 0,
            background:
              'radial-gradient(circle, rgba(186, 248, 91, 0.09) 0%, rgba(186, 248, 91, 0.025) 38%, transparent 70%)',
          }}
        />
      )}

      {/* Flowing organic threads & subtle particles */}
      <HeroThreadsCanvas containerRef={sectionRef} />

      {/* Main asymmetric two-column content */}
      <div className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 pt-28 sm:pt-32 lg:pt-28 pb-6 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center w-full">
          {/* Left column: Editorial typography & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 mb-6"
            >
              <span className="accent-dot shadow-[0_0_12px_rgba(186,248,91,0.65)]" />
              <span className="text-[#EEEFE9]/90 text-xs sm:text-[13px] font-medium tracking-[0.14em] uppercase">
                Hey, I&apos;m Mayank Verma.
              </span>
            </motion.div>

            {/* Editorial Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold text-[clamp(2.75rem,6.2vw,5.15rem)] leading-[0.98] tracking-[-0.045em] text-[#EEEFE9] mb-6"
            >
              I build things that
              <br />
              work{' '}
              <span className="text-[#BAF85B]">differently.</span>
            </motion.h1>

            {/* Supporting Description */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-[#9298A2] leading-relaxed max-w-lg mb-9 font-normal"
            >
              Full-stack engineer and open-source builder. Building{' '}
              <a
                href="https://pathloom-two.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#EEEFE9] hover:text-[#BAF85B] transition-colors underline decoration-[#EEEFE9]/25 underline-offset-4 hover:decoration-[#BAF85B]"
              >
                Pathloom
              </a>{' '}
              and{' '}
              <a
                href="https://github.com/Olive-together"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#EEEFE9] hover:text-[#BAF85B] transition-colors underline decoration-[#EEEFE9]/25 underline-offset-4 hover:decoration-[#BAF85B]"
              >
                Olive
              </a>
              .
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3.5 mb-8"
            >
              <MagneticButton href="#projects" className="btn-primary group">
                <span>Explore my work</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </MagneticButton>

              <MagneticButton href="#about" className="btn-secondary">
                About me
              </MagneticButton>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.38 }}
              className="flex items-center gap-4"
            >
              {SOCIAL_LINKS.map(item => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#9298A2] hover:text-[#EEEFE9] transition-colors py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BAF85B] rounded"
                >
                  <item.icon size={16} />
                  <span>{item.label}</span>
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right column: Portrait integrated organically into background */}
          <div className="lg:col-span-5 relative flex items-end justify-center lg:justify-end self-end min-h-[340px] sm:min-h-[420px] lg:min-h-[540px]">
            {/* Dark architectural halo disc behind portrait */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute bottom-6 right-1/2 translate-x-1/2 lg:right-2 lg:translate-x-0 h-[280px] w-[280px] sm:h-[360px] sm:w-[360px] lg:h-[430px] lg:w-[430px] rounded-full bg-[#191D23]/80 border border-[#EEEFE9]/[0.05] shadow-[0_0_90px_rgba(186,248,91,0.08)]"
            />

            {/* Subtle lime rim glow behind shoulders */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-10 right-1/2 translate-x-1/2 lg:right-12 lg:translate-x-0 h-[220px] w-[220px] sm:h-[280px] sm:w-[280px] rounded-full bg-[#BAF85B]/[0.12] blur-[75px]"
            />

            {/* Tiltable portrait */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              style={{
                perspective: 900,
                rotateX: interactiveEnabled ? portraitRotateX : 0,
                rotateY: interactiveEnabled ? portraitRotateY : 0,
                x: interactiveEnabled ? portraitShiftX : 0,
                y: interactiveEnabled ? portraitShiftY : 0,
                transformStyle: 'preserve-3d',
              }}
              className="relative z-10 w-[290px] sm:w-[360px] lg:w-[430px] xl:w-[460px] will-change-transform select-none"
            >
              <img
                src={PORTRAIT_SRC}
                alt="Portrait of Mayank Verma"
                loading="eager"
                decoding="async"
                className="w-full h-auto object-contain object-bottom grayscale-[88%] contrast-[1.07] brightness-[0.94] drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)] [mask-image:linear-gradient(to_bottom,black_76%,transparent_100%)]"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom editorial bar */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 pb-6 pt-2">
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-3 sm:gap-4 shrink-0 text-xs sm:text-[13px] font-medium text-[#EEEFE9]/85">
            <a
              href="https://pathloom-two.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#BAF85B] transition-colors"
            >
              Pathloom
              <ArrowUpRight size={13} className="text-[#9298A2]" />
            </a>
            <span className="h-3.5 w-px bg-[#EEEFE9]/15" aria-hidden="true" />
            <a
              href="https://www.olive-ldt.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#BAF85B] transition-colors"
            >
              Olive
              <ArrowUpRight size={13} className="text-[#9298A2]" />
            </a>
          </div>

          <div className="h-px flex-1 bg-[#EEEFE9]/10" aria-hidden="true" />

          <a
            href="#projects"
            aria-label="Scroll to projects"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#EEEFE9]/20 text-[#EEEFE9]/80 hover:border-[#BAF85B] hover:text-[#BAF85B] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BAF85B]"
          >
            <ChevronDown size={16} />
          </a>

          <div className="hidden sm:block h-px flex-1 bg-[#EEEFE9]/10" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
