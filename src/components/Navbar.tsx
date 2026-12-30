import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { href: '#projects',     label: 'Projects' },
  { href: '#open-source',  label: 'Open source' },
  { href: '#technologies', label: 'Skills' },
  { href: '#about',        label: 'About' },
  { href: '#contact',      label: 'Contact' },
];

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4 sm:pt-5 pointer-events-none">
        <div className="max-w-fit mx-auto pointer-events-auto">
          <div
            className={`flex items-center gap-3 sm:gap-5 px-4 sm:px-5 h-12 sm:h-[52px] rounded-full border backdrop-blur-xl transition-all duration-300 ${
              scrolled
                ? 'bg-[#0D0F12]/82 border-[#EEEFE9]/14 shadow-[0_12px_40px_rgba(0,0,0,0.55)]'
                : 'bg-[#191D23]/48 border-[#EEEFE9]/10 shadow-[0_8px_32px_rgba(0,0,0,0.35)]'
            }`}
          >
            {/* Brand */}
            <a
              href="#hero"
              className="flex items-center gap-2.5 text-[#EEEFE9] hover:text-white transition-colors select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BAF85B] rounded-full px-1"
              aria-label="Mayank Verma — Home"
            >
              <span className="font-display font-bold text-base sm:text-[17px] tracking-[-0.04em]">
                MV<span className="text-[#BAF85B]">.</span>
              </span>
            </a>

            {/* Divider */}
            <span className="hidden md:block w-px h-4 bg-[#EEEFE9]/12" aria-hidden="true" />

            {/* Desktop Nav */}
            <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
              {NAV_ITEMS.map(item => (
                <a
                  key={item.href}
                  href={item.href}
                  className="px-3 py-1.5 text-[13px] font-medium text-[#9298A2] hover:text-[#EEEFE9] transition-colors rounded-full hover:bg-[#EEEFE9]/[0.05] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BAF85B]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Right CTA */}
            <div className="flex items-center gap-2 pl-1">
              <a
                href="/resume24.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-[#BAF85B] hover:bg-[#CAFF78] text-[#0D0F12] text-[13px] font-semibold tracking-[-0.01em] transition-all duration-200 hover:shadow-[0_0_20px_rgba(186,248,91,0.3)] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BAF85B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D0F12]"
              >
                Resume
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen(prev => !prev)}
                className="md:hidden inline-flex items-center justify-center w-8 h-8 rounded-full text-[#EEEFE9]/80 hover:text-[#EEEFE9] hover:bg-[#EEEFE9]/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BAF85B]"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X size={16} /> : <Menu size={16} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Floating Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-4 top-20 z-40 rounded-2xl bg-[#12151A]/95 backdrop-blur-2xl border border-[#EEEFE9]/12 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.65)] md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {NAV_ITEMS.map(item => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 text-sm font-medium text-[#EEEFE9]/85 hover:text-[#BAF85B] hover:bg-[#EEEFE9]/[0.04] transition-colors rounded-xl"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-2 mt-2 border-t border-[#EEEFE9]/8 flex items-center gap-2 px-2">
                <a
                  href="/resume24.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center px-4 py-2.5 rounded-full bg-[#BAF85B] text-[#0D0F12] text-sm font-semibold"
                >
                  View Resume
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
