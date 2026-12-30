import React from 'react';
import { ArrowUp, Github, Linkedin, Twitter, FileText } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/8 bg-[#080808] py-12 text-white/50 text-xs">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Branding */}
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 bg-[#B6FF00] text-black font-bold flex items-center justify-center text-xs tracking-tight rounded-sm">
            MV
          </div>
          <div>
            <div className="text-white font-medium text-sm tracking-tight">
              Mayank Verma
            </div>
            <div className="text-[11px] text-white/40">
              Full Stack & Systems Developer · IIIT Bhopal
            </div>
          </div>
        </div>

        {/* Center Nav / Statement */}
        <div className="flex items-center gap-6 text-xs text-white/50">
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <a href="#coding-profiles" className="hover:text-white transition-colors">Profiles</a>
          <a href="#open-source" className="hover:text-white transition-colors">Open Source</a>
          <a href="#about" className="hover:text-white transition-colors">About</a>
        </div>

        {/* Right Links & Back to Top */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <a
              href="https://github.com/webermayank"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded bg-white/[0.03] border border-white/8 hover:border-white/20 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <Github size={14} />
            </a>
            <a
              href="https://www.linkedin.com/in/mayank-kumar-verma-17a5b72a2/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded bg-white/[0.03] border border-white/8 hover:border-white/20 hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={14} />
            </a>
            <a
              href="https://x.com/MayankV0611"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded bg-white/[0.03] border border-white/8 hover:border-white/20 hover:text-white transition-colors"
              aria-label="Twitter / X"
            >
              <Twitter size={14} />
            </a>
            <a
              href="/resume24.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded bg-white/[0.03] border border-white/8 hover:border-white/20 hover:text-white transition-colors"
              aria-label="Resume"
              title="Resume PDF"
            >
              <FileText size={14} />
            </a>
          </div>

          <button
            onClick={scrollToTop}
            className="p-2 rounded bg-white/[0.03] border border-white/8 hover:border-white/20 hover:text-white transition-colors flex items-center gap-1.5 ml-2"
            title="Return to top"
            aria-label="Return to top"
          >
            <ArrowUp size={13} />
            <span className="text-[11px] hidden sm:inline">Top</span>
          </button>
        </div>

      </div>

      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[11px] text-white/35 gap-3">
        <div>
          © {currentYear} Mayank Verma. Designed with understated precision.
        </div>
        <div className="flex items-center gap-2 text-white/40">
          <span className="w-1.5 h-1.5 rounded-full bg-[#B6FF00]" />
          <span>Open to opportunities</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;