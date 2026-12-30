import React from 'react';
import { motion } from 'framer-motion';
import { GitPullRequest, GitMerge, ArrowUpRight, Github, CheckCircle2 } from 'lucide-react';

const CONTRIBUTIONS = [
  {
    id: 'pr-optimization',
    badge: 'PR #731 & #793 — Merged',
    title: 'Local Dev Server Cold-Start Optimization',
    subtitle: '10–13% startup speedup',
    description:
      'Diagnosed and eliminated redundant file resolution overhead during local development server initialization. Streamlined module dependency graphs and pre-bundling caches, achieving a verified 10–13% faster server startup time.',
    highlights: [
      'Identified unmemoized dynamic imports blocking early process bootstrap',
      'Optimized file watcher initialization to prevent cold-start bottlenecks',
      'Verified performance gain through automated benchmark timing scripts',
    ],
    codeSnippet: `- await scanAllDependencies(config.root); // 2420ms
+ const cachedGraph = resolveCachedGraph(config.root);
+ await fastPrebundle(cachedGraph);      // 2105ms (-13%)`,
  },
  {
    id: 'olive-together',
    badge: '@Olive-together · Founder',
    title: 'Founded Olive Open-Source Organization',
    subtitle: 'Active lead — NestJS / Prisma / React',
    description:
      'Created and maintain the Olive-together open-source ecosystem — a modular, location-aware social discovery platform. Established CI/CD workflows, open-source guidelines, and documentation for external contributors.',
    highlights: [
      'Architected olive-backend with strict TypeScript typing and Prisma migrations',
      'Configured Dockerized multi-environment setups and automated CI testing',
      'Established transparent contributor onboarding and issue tracking',
    ],
    link: 'https://github.com/Olive-together',
    linkText: 'github.com/Olive-together',
  },
  {
    id: 'multi-org',
    badge: '3+ Organizations · Contributor',
    title: 'Community Contributions & Mentorship',
    subtitle: 'Web & Mentorship Lead, Axios Club — IIIT Bhopal',
    description:
      'Active contributor across 3+ organizations. As Web & Mentorship Lead at Axios Development Club (IIIT Bhopal), delivered 4 technical workshops to 200+ peers and mentored 100+ junior engineers through 1:1 code reviews.',
    highlights: [
      'Standardized Git workflows and PR review criteria for student cohorts',
      'Maintained community web platforms serving 100+ monthly active developers',
      'Guided first-time contributors from fork to merged upstream PR',
    ],
    link: 'https://github.com/webermayank',
    linkText: 'github.com/webermayank',
  },
];

const OpenSource: React.FC = () => {
  return (
    <section id="open-source" className="section-container border-t border-white/8">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <span className="section-label">Open Source</span>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="section-title">Open-Source Contributions</h2>
            <p className="section-subtitle">
              Beyond personal projects — actively contributing upstream to software ecosystems,
              delivering measurable performance improvements and leading collaborative organizations.
            </p>
          </div>
          <a
            href="https://github.com/webermayank"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary self-start md:self-auto shrink-0"
          >
            <Github size={14} />
            GitHub Profile
          </a>
        </div>
      </motion.div>

      {/* Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {CONTRIBUTIONS.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="h-full"
          >
            <div className="card h-full p-6 flex flex-col justify-between group">
              <div>

                {/* Badge */}
                <div className="flex items-center gap-2 mb-4">
                  <GitMerge size={13} className="text-[#B6FF00]" />
                  <span className="text-xs text-[#B6FF00] font-medium">{item.badge}</span>
                </div>

                {/* Title */}
                <h3 className="font-display text-lg font-semibold text-[#F5F5F5] leading-snug mb-1 group-hover:text-white transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-[#A0A0A0] mb-4">{item.subtitle}</p>

                {/* Description */}
                <p className="text-sm text-[#A0A0A0] leading-relaxed mb-5">
                  {item.description}
                </p>

                {/* Code snippet */}
                {item.codeSnippet && (
                  <div className="bg-[#0C0C0C] border border-white/7 p-3 mb-5 rounded-sm overflow-x-auto">
                    <pre className="text-xs text-[#A0A0A0] font-mono leading-relaxed whitespace-pre">
                      <code>{item.codeSnippet}</code>
                    </pre>
                  </div>
                )}

                {/* Highlights */}
                <ul className="space-y-2 mb-5">
                  {item.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-[#A0A0A0]">
                      <CheckCircle2 size={13} className="text-[#B6FF00] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

              </div>

              {/* Footer link */}
              {item.link ? (
                <div className="pt-4 border-t border-white/7 flex items-center justify-between text-xs">
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-[#B6FF00] hover:text-[#c8ff33] transition-colors font-medium"
                  >
                    {item.linkText}
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              ) : (
                <div className="pt-4 border-t border-white/7 flex items-center gap-2 text-xs text-[#555555]">
                  <GitPullRequest size={12} className="text-[#B6FF00]" />
                  <span>Merged upstream</span>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  );
};

export default OpenSource;
