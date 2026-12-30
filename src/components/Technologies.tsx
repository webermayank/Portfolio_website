import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface TechItem {
  name: string;
  projectUsage: string;
  architectureDetail: string;
}

const SKILL_GROUPS: {
  category: string;
  items: TechItem[];
}[] = [
  {
    category: 'Languages',
    items: [
      { name: 'TypeScript', projectUsage: 'Olive, Trakx', architectureDetail: 'End-to-end strict typing across NestJS controllers, Prisma entities, and frontend client contracts.' },
      { name: 'Python', projectUsage: 'ParkSense AI, eVakeel, Felion', architectureDetail: 'FastAPI microservices, geospatial data wrangling, and RAG NLP pipeline engineering.' },
      { name: 'Java', projectUsage: 'Competitive Programming', architectureDetail: 'Core algorithms, concurrent structures, and high-performance competitive programming.' },
      { name: 'JavaScript (ES6+)', projectUsage: 'SyncPad AI, WebHisExt', architectureDetail: 'Async event loop, Node.js runtimes, WebSockets, and Chrome Extensions APIs.' },
      { name: 'SQL', projectUsage: 'Olive, Trakx, ParkSense AI', architectureDetail: 'Complex relational schemas, geospatial queries, indexes, and transactions.' },
    ],
  },
  {
    category: 'Backend & APIs',
    items: [
      { name: 'NestJS', projectUsage: 'Olive — Together', architectureDetail: 'Enterprise-grade modular architecture with dependency injection, guards, and WebSocket gateways.' },
      { name: 'Node.js & Express', projectUsage: 'Trakx, SyncPad AI, Felion', architectureDetail: 'Event-driven asynchronous REST services, multipart file streaming, and authentication middleware.' },
      { name: 'FastAPI', projectUsage: 'ParkSense AI', architectureDetail: 'Asynchronous high-throughput Python API serving sub-200ms spatial analytics endpoints.' },
      { name: 'WebSockets', projectUsage: 'Olive — Together', architectureDetail: 'Low-latency bidirectional socket gateways for real-time messaging.' },
      { name: 'REST API Design', projectUsage: 'All Projects', architectureDetail: 'Contract-first API design, idempotent mutations, status codes, and rate limiting.' },
    ],
  },
  {
    category: 'Databases & Cache',
    items: [
      { name: 'PostgreSQL', projectUsage: 'Olive, Trakx', architectureDetail: 'Relational data modeling, ACID transactions, and Neon serverless connection pooling.' },
      { name: 'Redis', projectUsage: 'Olive (Upstash), Trakx', architectureDetail: 'Distributed Pub/Sub message broker, presence states, and ephemeral session caching.' },
      { name: 'Prisma ORM', projectUsage: 'Olive, Trakx', architectureDetail: 'Type-safe query construction, automated migrations, and schema normalization.' },
      { name: 'MongoDB', projectUsage: 'Document Stores', architectureDetail: 'Schema-free hierarchical document storage and aggregation pipelines.' },
      { name: 'Firebase / Firestore', projectUsage: 'Felion', architectureDetail: 'Real-time document sync, security rules, and serverless persistence for AI chats.' },
    ],
  },
  {
    category: 'Cloud & Infrastructure',
    items: [
      { name: 'Docker', projectUsage: 'Olive, Felion', architectureDetail: 'Multi-stage container builds ensuring reproducible local and cloud deployment targets.' },
      { name: 'Google Cloud Run', projectUsage: 'Olive, Felion', architectureDetail: 'Serverless container orchestration with auto-scaling, revision control, and secret management.' },
      { name: 'Vertex AI (Gemini)', projectUsage: 'Felion', architectureDetail: 'Integrating LLMs, prompt conditioning, and conversational context pipelines in production.' },
      { name: 'GitHub Actions', projectUsage: 'Olive, Upstream Repos', architectureDetail: 'Automated test suites, linter gates, and deployment pipelines to cloud targets.' },
      { name: 'AWS (S3 & EC2)', projectUsage: 'SyncPad AI', architectureDetail: 'Direct multipart file uploads to S3, IAM permission policies, and EC2 host setups.' },
    ],
  },
  {
    category: 'Frontend',
    items: [
      { name: 'React.js', projectUsage: 'Portfolio, Olive Web, Felion', architectureDetail: 'Custom hooks, state normalization, component composition, and virtual DOM tuning.' },
      { name: 'Next.js', projectUsage: 'Production Frontends', architectureDetail: 'Server-side rendering, incremental static generation, and optimized client bundles.' },
      { name: 'Tailwind CSS', projectUsage: 'All Interfaces', architectureDetail: 'Utility-first responsive layouts, custom theme tokens, and near-black acid palettes.' },
      { name: 'Mapbox / Leaflet', projectUsage: 'ParkSense AI, Olive', architectureDetail: 'Interactive geospatial tile layers, spatial heatmap rendering, and cluster overlays.' },
    ],
  },
  {
    category: 'System Engineering',
    items: [
      { name: 'System Architecture', projectUsage: 'Olive, Trakx, ParkSense AI', architectureDetail: 'Designing decoupled microservices, database normalization, and fault-tolerant APIs.' },
      { name: 'Auth & RBAC', projectUsage: 'Olive — Together', architectureDetail: 'Dual JWT token rotation (Access + Refresh), Passport.js, and granular permission guards.' },
      { name: 'Real-Time Event Systems', projectUsage: 'Olive — Together', architectureDetail: 'Event-driven architectures using Redis channels, WebSocket rooms, and socket broadcast.' },
      { name: 'Performance Profiling', projectUsage: 'Merged PR #731, #793', architectureDetail: 'Dependency graph trimming, memory leak analysis, and cold-start startup optimization.' },
    ],
  },
];

const Technologies: React.FC = () => {
  const [inspectedTech, setInspectedTech] = useState<TechItem>(SKILL_GROUPS[0].items[0]);

  return (
    <section id="technologies" className="section-container border-t border-white/8">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <span className="section-label">Skills</span>
        <h2 className="section-title">Engineering Capabilities</h2>
        <p className="section-subtitle">
          Technologies chosen for reliability, scale, and performance.
          Select any skill to see how it is applied in production.
        </p>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* Left: Skills matrix */}
        <div className="lg:col-span-8 space-y-5">
          {SKILL_GROUPS.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: gi * 0.05 }}
              className="card p-5"
            >
              {/* Group header */}
              <div className="text-xs font-semibold text-[#F5F5F5] tracking-wide mb-3 pb-2 border-b border-white/7">
                {group.category}
              </div>

              {/* Skill pills */}
              <div className="flex flex-wrap gap-2">
                {group.items.map(tech => {
                  const isSelected = inspectedTech.name === tech.name;
                  return (
                    <button
                      key={tech.name}
                      onClick={() => setInspectedTech(tech)}
                      className={`text-xs px-3 py-1.5 transition-all duration-200 border rounded-sm ${
                        isSelected
                          ? 'bg-[#B6FF00] text-black font-semibold border-[#B6FF00]'
                          : 'bg-transparent text-[#A0A0A0] border-white/8 hover:border-white/20 hover:text-[#F5F5F5]'
                      }`}
                    >
                      {tech.name}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Right: Inspector */}
        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="card p-6"
          >
            <div className="mb-4 pb-4 border-b border-white/7">
              <span className="text-[10px] text-[#555555] uppercase tracking-wide block mb-1">
                Selected
              </span>
              <h3 className="font-display text-xl font-bold text-[#F5F5F5]">
                {inspectedTech.name}
              </h3>
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-[10px] text-[#555555] uppercase tracking-wide block mb-1.5">
                  Used in
                </span>
                <div className="text-sm text-[#B6FF00] font-medium">
                  {inspectedTech.projectUsage}
                </div>
              </div>

              <div>
                <span className="text-[10px] text-[#555555] uppercase tracking-wide block mb-1.5">
                  Role & Impact
                </span>
                <p className="text-sm text-[#A0A0A0] leading-relaxed">
                  {inspectedTech.architectureDetail}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

      </div>

    </section>
  );
};

export default Technologies;
