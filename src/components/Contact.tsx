import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Twitter, Send, FileText, Download, Copy, Check, ArrowUpRight } from 'lucide-react';

const REASONS = [
  'Full-Time Engineering Role',
  'System Architecture Consulting',
  'Open-Source Collaboration',
  'Technical Inquiry',
];

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    reason: REASONS[0],
    message: '',
  });
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  const primaryEmail = 'mayanklatest2025@gmail.com';

  const copyEmail = () => {
    navigator.clipboard.writeText(primaryEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: '84cb2091-24e5-4518-96e1-db59204a6724',
          name: formData.name,
          email: formData.email,
          reason: formData.reason,
          message: formData.message,
          subject: `Portfolio Inquiry from ${formData.name} [${formData.reason}]`,
        }),
      });
      const data = await response.json();
      if (data.success) {
        setSubmitStatus({
          type: 'success',
          message: "Thank you! Your message has been sent successfully. I'll get back to you shortly.",
        });
        setFormData({ name: '', email: '', reason: REASONS[0], message: '' });
      } else {
        throw new Error(data.message || 'Error occurred');
      }
    } catch {
      setSubmitStatus({
        type: 'error',
        message: 'Could not send message. Please write directly to mayanklatest2025@gmail.com.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-container border-t border-white/8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <span className="section-label">Contact</span>
        <h2 className="section-title">Let's work together</h2>
        <p className="section-subtitle">
          Available for full-time software engineering roles, high-scale architecture initiatives,
          and open-source collaboration.
        </p>
      </motion.div>

      {/* Grid: Details & Direct Channels + Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/8">
              <span className="text-xs font-medium text-white/50 uppercase tracking-wider">
                Direct Communication
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#B6FF00]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B6FF00]" />
                Available for hire
              </span>
            </div>

            {/* Email Box */}
            <div className="p-3.5 bg-white/[0.02] border border-white/8 rounded-md mb-5">
              <div className="text-[10px] text-white/40 uppercase tracking-wider mb-1">
                Primary Email
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium text-[#F5F5F5] select-all truncate">
                  {primaryEmail}
                </span>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="px-2.5 py-1 bg-white/[0.06] hover:bg-white/[0.12] text-white text-xs rounded transition-colors flex items-center gap-1.5 shrink-0"
                  aria-label="Copy email address"
                >
                  {copied ? <Check size={12} className="text-[#B6FF00]" /> : <Copy size={12} />}
                  <span className="text-[11px]">{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div className="space-y-2 mb-6">
              <a
                href="https://github.com/webermayank"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded bg-white/[0.02] border border-white/6 hover:border-white/16 hover:bg-white/[0.04] transition-all group"
              >
                <div className="flex items-center gap-3">
                  <Github size={16} className="text-white/60 group-hover:text-white transition-colors" />
                  <div>
                    <div className="text-xs font-medium text-white/90">GitHub</div>
                    <div className="text-[11px] text-white/45">@webermayank</div>
                  </div>
                </div>
                <ArrowUpRight size={14} className="text-white/30 group-hover:text-white transition-colors" />
              </a>

              <a
                href="https://www.linkedin.com/in/mayank-kumar-verma-17a5b72a2/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded bg-white/[0.02] border border-white/6 hover:border-white/16 hover:bg-white/[0.04] transition-all group"
              >
                <div className="flex items-center gap-3">
                  <Linkedin size={16} className="text-white/60 group-hover:text-white transition-colors" />
                  <div>
                    <div className="text-xs font-medium text-white/90">LinkedIn</div>
                    <div className="text-[11px] text-white/45">in/mayank-kumar-verma</div>
                  </div>
                </div>
                <ArrowUpRight size={14} className="text-white/30 group-hover:text-white transition-colors" />
              </a>

              <a
                href="https://x.com/MayankV0611"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded bg-white/[0.02] border border-white/6 hover:border-white/16 hover:bg-white/[0.04] transition-all group"
              >
                <div className="flex items-center gap-3">
                  <Twitter size={16} className="text-white/60 group-hover:text-white transition-colors" />
                  <div>
                    <div className="text-xs font-medium text-white/90">Twitter / X</div>
                    <div className="text-[11px] text-white/45">@MayankV0611</div>
                  </div>
                </div>
                <ArrowUpRight size={14} className="text-white/30 group-hover:text-white transition-colors" />
              </a>
            </div>

            {/* Resume Button */}
            <div className="border-t border-white/8 pt-5">
              <span className="text-[11px] text-white/45 uppercase tracking-wider block mb-3 font-medium">
                Curriculum Vitae
              </span>
              <div className="flex gap-2.5">
                <a
                  href="/resume24.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 px-3 rounded bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 hover:border-white/20 text-xs text-white font-medium flex items-center justify-center gap-2 transition-all"
                >
                  <FileText size={13} />
                  <span>View Resume</span>
                </a>
                <a
                  href="/resume24.pdf"
                  download="Mayank_Verma_Resume.pdf"
                  className="p-2 rounded bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 hover:border-white/20 text-white/70 hover:text-white flex items-center justify-center transition-all"
                  title="Download Resume PDF"
                  aria-label="Download Resume PDF"
                >
                  <Download size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Form (7 cols) */}
        <div className="lg:col-span-7">
          <div className="card p-6 sm:p-8">
            <h3 className="font-display font-medium text-base text-[#F5F5F5] mb-5">
              Send a message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Reason Selector */}
              <div>
                <label className="block text-xs font-medium text-white/60 mb-2">
                  Topic of interest
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {REASONS.map(r => {
                    const isSelected = formData.reason === r;
                    return (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setFormData(p => ({ ...p, reason: r }))}
                        className={`p-2.5 text-xs text-left rounded border transition-all ${
                          isSelected
                            ? 'bg-[#B6FF00]/12 text-[#B6FF00] font-medium border-[#B6FF00]/40'
                            : 'bg-white/[0.02] text-white/70 border-white/8 hover:border-white/16 hover:text-white'
                        }`}
                      >
                        {r}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name & Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-medium text-white/60 mb-1.5">
                    Your name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Alex Mercer"
                    className="w-full px-3.5 py-2.5 rounded bg-white/[0.03] border border-white/10 text-white text-sm outline-none focus:border-white/30 transition-colors placeholder:text-white/25"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-medium text-white/60 mb-1.5">
                    Your email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="alex@example.com"
                    className="w-full px-3.5 py-2.5 rounded bg-white/[0.03] border border-white/10 text-white text-sm outline-none focus:border-white/30 transition-colors placeholder:text-white/25"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-xs font-medium text-white/60 mb-1.5">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share details about your team, role scope, or project goals..."
                  className="w-full p-3.5 rounded bg-white/[0.03] border border-white/10 text-white text-sm outline-none focus:border-white/30 transition-colors placeholder:text-white/25 resize-y min-h-[120px]"
                />
              </div>

              {/* Status Message */}
              {submitStatus.type && (
                <div
                  className={`p-3 text-xs rounded border ${
                    submitStatus.type === 'success'
                      ? 'bg-[#B6FF00]/10 border-[#B6FF00]/30 text-[#B6FF00]'
                      : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                  }`}
                >
                  {submitStatus.message}
                </div>
              )}

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-accent w-full justify-center text-sm py-3 font-semibold"
              >
                {isSubmitting ? (
                  <span>Sending message...</span>
                ) : (
                  <>
                    <Send size={14} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;