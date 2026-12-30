import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ProjectCard, { Project } from './ProjectCard';
import PathloomPreview from './PathloomPreview';

const PROJECTS_DATA: Project[] = [
  {
    id: 100,
    title: 'Pathloom — Local-First AI Code Intelligence',
    subtitle: 'Interactive Dependency Graphs & Fast Local Search',
    description:
      'An open-source developer tool that transforms complex codebases into interactive dependency graphs, enabling developers to visualize relationships between files, functions, classes, and modules through local code analysis, fast search, and optional AI-powered explanations.',
    highlights: [
      'Interactive dependency graph visualization',
      'Incremental indexing using SHA-256 and SQLite',
      'Tree-sitter-based code parsing & SQLite FTS5 search',
      'Optional AI explanations via local and cloud providers',
    ],
    stats: [
      { value: '4.5×', label: 'Faster single-file re-index' },
      { value: '6.3×', label: 'Faster unchanged repo index' },
      { value: '12–15 ms', label: 'Median search latency' },
    ],
    customPreview: <PathloomPreview />,
    tags: [
      'TypeScript',
      'Node.js',
      'Tree-sitter',
      'SQLite',
      'Fastify',
      'React',
      'React Flow',
      'Gemini',
      'Ollama',
    ],
    category: 'ai',
    demoUrl: 'https://pathloom-two.vercel.app/',
    demoLabel: 'Live Website',
    npmUrl: 'https://www.npmjs.com/package/@pathloom/cli',
    prominent: true,
  },
  {
    id: 101,
    title: 'Olive — Together',
    subtitle: 'Location-Aware Social Discovery Platform',
    description:
      'A location-aware social discovery platform connecting people through shared interests and physical proximity. Built as an open-source ecosystem with NestJS microservices, real-time WebSockets, Redis Pub/Sub, and geospatial radius filtering.',
    highlights: [
      'Modular NestJS backend with Prisma ORM & PostgreSQL (Neon)',
      'Real-time bidirectional messaging with WebSockets & Upstash Redis',
      'Geospatial radius filtering with Leaflet & GeoJSON',
      'JWT rotation, Google OAuth, Docker & Google Cloud Run CI/CD',
    ],
    stats: [
      { value: 'MIT', label: 'Open-source license' },
      { value: 'NestJS', label: 'Backend runtime' },
      { value: 'Cloud Run', label: 'Deployment target' },
    ],
    image: '/lovable-uploads/olive.png',
    tags: [
      'NestJS',
      'TypeScript',
      'PostgreSQL',
      'Prisma ORM',
      'Redis',
      'WebSockets',
      'Docker',
      'Cloud Run',
    ],
    category: 'systems',
    demoUrl: 'https://www.olive-ldt.me/',
    demoLabel: 'Live Website',
    githubUrl: 'https://github.com/orgs/Olive-together/',
    githubLabel: 'GitHub',
    prominent: true,
  },
  {
    id: 1,
    title: 'ParkSense AI — Traffic Data Dashboard',
    subtitle: 'Geospatial Heatmaps & Sub-200ms API',
    description:
      'High-concurrency data visualization dashboard ingesting 50,000+ parking violation records to surface congestion hotspots across Bengaluru.',
    engineeringHighlight:
      'Built 8 backend endpoints in FastAPI and Node.js serving map and forecast data with sub-200ms latency. Rendered spatial heatmaps of 10,000+ points with dynamic density filtering.',
    image: '/lovable-uploads/parksense.png',
    tags: ['FastAPI', 'Node.js', 'React', 'Mapbox', 'Leaflet', 'Python', 'Geospatial'],
    category: 'data',
    githubUrl: 'https://github.com/webermayank/ParkSense-AI',
  },
  {
    id: 2,
    title: 'Felion — AI Wellness Platform',
    subtitle: 'LLM Processing & Crisis Detection',
    description:
      'Production-grade mental wellness platform using React, Node.js, and Google Cloud Run. Integrates Vertex AI Gemini for emotion-aware conversational interactions.',
    engineeringHighlight:
      'Event-driven microservice architecture on Cloud Run with asynchronous AI request processing. Built a crisis-keyword detection layer routing flagged conversations to crisis helpline resources.',
    image: '/lovable-uploads/felion.png',
    tags: ['Vertex AI', 'Docker', 'Cloud Run', 'React', 'Node.js', 'Firestore', 'Python'],
    category: 'ai',
    demoUrl: 'https://youth-mental-wellness-brown.vercel.app/',
    githubUrl: 'https://github.com/webermayank/Youth-Mental-Wellness',
  },
  {
    id: 3,
    title: 'Trakx — Financial Expense Ledger',
    subtitle: 'SMS Ingestion & Double-Entry Ledger',
    description:
      'Intelligent personal finance engine that automatically ingests bank SMS and UPI notifications, converts them into structured double-entry ledger records, and calculates real-time analytics.',
    engineeringHighlight:
      'Deterministic regex-based parser converting unstructured SMS messages into structured transaction records (85% validated accuracy). Full-stack pipeline with Prisma ORM and JWT auth.',
    image: '/lovable-uploads/trakx.png',
    tags: ['TypeScript', 'Node.js', 'Prisma ORM', 'PostgreSQL', 'Redis', 'React Native'],
    category: 'systems',
    githubUrl: 'https://github.com/webermayank/Trakx',
  },
  {
    id: 4,
    title: 'SyncPad AI — Document Hub',
    subtitle: 'AI Text Editor & AWS S3 Storage',
    description:
      'Full-stack application enabling users to create, organize, and synthesize documents with AI-assisted processing — summarization, enhancement, and explanation via OpenAI API.',
    engineeringHighlight:
      'RESTful microservices with Node.js/Express, secure document handling with AWS S3, deployed on AWS EC2 with strict CORS and credential encapsulation.',
    image: '/lovable-uploads/syncpad.png',
    tags: ['React', 'Node.js', 'Express', 'AWS S3', 'AWS EC2', 'OpenAI API'],
    category: 'ai',
    demoUrl: 'https://mkvprjt.syncpadai.xyz/',
    githubUrl: 'https://github.com/webermayank/Sync-Pad_AI',
  },
  {
    id: 5,
    title: 'eVakeel — AI Legal Companion',
    subtitle: 'RAG Architecture · MUJ Hackathon R3',
    description:
      'Intelligent legal advisory platform making Indian statutory information accessible. Uses NLP and retrieval to deliver contextual legal insights.',
    engineeringHighlight:
      'RAG architecture indexing legal penal codes and statutes. Qualified as a Finalist in Round 3 of MUJ Hackathon.',
    image: '/lovable-uploads/evakeel.png',
    tags: ['Python', 'JavaScript', 'ML/NLP', 'RAG', 'Vector Search'],
    category: 'ai',
    demoUrl: 'https://e-vakeel-mu-jhack-x.vercel.app/',
    githubUrl: 'https://github.com/webermayank/eVakeel_MUJhackX',
  },
  {
    id: 6,
    title: 'WebHisExt — Chrome Extension',
    subtitle: 'URL History Tracking & Search Extraction',
    description:
      'Lightweight Chrome extension that tracks browsing history, extracts search queries, and provides a management dashboard with IndexedDB.',
    engineeringHighlight:
      'Built on Chrome Extensions Manifest V3 APIs with IndexedDB for persistent, zero-latency local storage across browser restarts with zero cloud footprint.',
    image: '/lovable-uploads/webhis.png',
    tags: ['JavaScript', 'Chrome Extension V3', 'IndexedDB', 'HTML5'],
    category: 'tools',
    githubUrl: 'https://github.com/webermayank/webHisExt',
  },
];

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI & Tools' },
  { id: 'systems', label: 'Backend' },
  { id: 'data', label: 'Geospatial' },
  { id: 'tools', label: 'Extensions' },
];

const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProjects =
    selectedCategory === 'all'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter(p => p.category === selectedCategory);

  const primaryPair =
    selectedCategory === 'all'
      ? filteredProjects.filter(p => p.prominent)
      : [];
  const restProjects =
    selectedCategory === 'all'
      ? filteredProjects.filter(p => !p.prominent)
      : filteredProjects;

  return (
    <section id="projects" className="section-container border-t border-[#EEEFE9]/[0.08]">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <span className="section-label">Projects</span>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="section-title">Selected Work</h2>
            <p className="section-subtitle">
              Developer tools, open-source platforms, distributed backends, geospatial pipelines,
              and AI systems — starting with Pathloom and Olive.
            </p>
          </div>

          {/* Filter pills */}
          <div className="flex items-center gap-2 flex-wrap shrink-0" role="tablist" aria-label="Filter projects">
            {CATEGORIES.map(cat => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`text-xs px-3.5 py-1.5 transition-all duration-200 border rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BAF85B] ${
                    isActive
                      ? 'bg-[#BAF85B] text-[#0D0F12] font-semibold border-[#BAF85B]'
                      : 'bg-transparent text-[#9298A2] border-[#EEEFE9]/12 hover:text-[#EEEFE9] hover:border-[#EEEFE9]/25'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Pathloom & Olive side-by-side with equal visual priority */}
      {primaryPair.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {primaryPair.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      )}

      {/* Remaining projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {restProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index + primaryPair.length}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;
