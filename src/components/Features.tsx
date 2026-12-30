import React from 'react';
import { motion } from 'framer-motion';
import {
  IconCode,
  IconBrain,
  IconCloud,
  IconDatabase,
  IconShield,
  IconBolt,
  IconRocket,
  IconNetwork,
} from '@tabler/icons-react';

const PRINCIPLES = [
  {
    icon: IconNetwork,
    title: 'Microservice Decoupling',
    description:
      'Designing discrete, single-responsibility services with strict interface contracts, preventing cascade failures and enabling independent scaling.',
  },
  {
    icon: IconBolt,
    title: 'Sub-200ms Latency',
    description:
      'Optimizing query paths, connection pools, and memory caching to deliver rapid p95 response latencies across data-intensive endpoints.',
  },
  {
    icon: IconBrain,
    title: 'Applied AI & RAG',
    description:
      'Deploying LLMs with safety boundaries, asynchronous execution queues, and vector search indexing for context-rich generation.',
  },
  {
    icon: IconCloud,
    title: 'Containerized Infrastructure',
    description:
      'Standardizing builds with multi-stage Dockerfiles and continuous GitHub Actions pipelines deploying to Google Cloud Run and AWS.',
  },
  {
    icon: IconDatabase,
    title: 'Relational & Spatial Schemas',
    description:
      'Modeling normalized relational databases with Prisma ORM, geospatial indexes, and low-latency Redis caching layers.',
  },
  {
    icon: IconShield,
    title: 'Zero-Trust Auth & RBAC',
    description:
      'Hardening applications with dual JWT token rotation, cryptographic verification, and granular role-based access policies.',
  },
  {
    icon: IconRocket,
    title: 'Real-Time Event Streams',
    description:
      'Leveraging WebSockets and Redis pub/sub backplanes for zero-delay message distribution and ephemeral presence tracking.',
  },
  {
    icon: IconCode,
    title: 'Strict Type Safety',
    description:
      'Maintaining complete end-to-end TypeScript integrity across databases, API contracts, and client consumption layers.',
  },
];

const Features: React.FC = () => {
  return (
    <section id="principles" className="section-container border-t border-white/8">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <span className="section-label">Philosophy</span>
        <h2 className="section-title">Engineering Principles</h2>
        <p className="section-subtitle">
          Architectural standards and design patterns applied across every production system.
        </p>
      </motion.div>

      {/* Grid of Principles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PRINCIPLES.map((principle, index) => {
          const Icon = principle.icon;
          return (
            <motion.div
              key={principle.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
            >
              <div className="card p-6 h-full group hover:border-white/16 transition-all">
                <div className="w-9 h-9 rounded-md bg-white/[0.04] border border-white/8 flex items-center justify-center mb-4 text-[#B6FF00] group-hover:bg-[#B6FF00]/10 transition-colors">
                  <Icon size={18} stroke={1.5} />
                </div>
                <h3 className="font-display font-medium text-[#F5F5F5] text-base mb-2 group-hover:text-white transition-colors">
                  {principle.title}
                </h3>
                <p className="text-xs text-white/55 leading-relaxed font-sans">
                  {principle.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Features;