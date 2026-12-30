import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight, Package } from 'lucide-react';

export interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  highlights?: string[];
  engineeringHighlight?: string;
  image?: string;
  customPreview?: React.ReactNode;
  tags: string[];
  category: 'all' | 'ai' | 'systems' | 'data' | 'tools';
  demoUrl?: string;
  demoLabel?: string;
  githubUrl?: string;
  githubLabel?: string;
  npmUrl?: string;
  stats?: { label: string; value: string }[];
  prominent?: boolean;
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tiltEnabled, setTiltEnabled] = useState(false);

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const smoothX = useSpring(normX, { stiffness: 180, damping: 18, mass: 0.7 });
  const smoothY = useSpring(normY, { stiffness: 180, damping: 18, mass: 0.7 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-3.5, 3.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3.5, -3.5]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    setTiltEnabled(!prefersReduced && !isTouch);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!tiltEnabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    normX.set((e.clientX - rect.left) / rect.width - 0.5);
    normY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    normX.set(0);
    normY.set(0);
  };

  const isProminent = Boolean(project.prominent);

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.3), ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
      style={{ perspective: 1000 }}
    >
      <motion.article
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        whileHover={tiltEnabled ? { y: -4 } : undefined}
        transition={{ type: 'spring', stiffness: 280, damping: 20 }}
        style={{
          rotateX: tiltEnabled ? rotateX : 0,
          rotateY: tiltEnabled ? rotateY : 0,
          transformStyle: 'preserve-3d',
        }}
        className="card h-full flex flex-col group overflow-hidden will-change-transform"
      >
        {/* Visual Header */}
        <div
          className={`relative overflow-hidden bg-[#0D0F12] border-b border-[#EEEFE9]/[0.06] ${
            isProminent ? 'h-56 sm:h-60' : 'h-48'
          }`}
        >
          {project.customPreview ? (
            project.customPreview
          ) : (
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
              loading="lazy"
            />
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#191D23]/90 via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className={`${isProminent ? 'p-6' : 'p-5'} flex-1 flex flex-col`}>
          <div className="flex-1">
            <h3
              className={`font-display font-semibold text-[#EEEFE9] group-hover:text-white transition-colors leading-snug mb-1 ${
                isProminent ? 'text-xl' : 'text-base'
              }`}
            >
              {project.title}
            </h3>
            <p className="text-xs text-[#BAF85B] mb-3 font-medium">
              {project.subtitle}
            </p>

            <p className="text-sm text-[#9298A2] leading-relaxed mb-4">
              {project.description}
            </p>

            {/* Compact internal benchmarks row (when provided) */}
            {project.stats && project.stats.length > 0 && (
              <div className="grid grid-cols-3 gap-2 mb-4">
                {project.stats.map(stat => (
                  <div
                    key={stat.label}
                    className="bg-[#0D0F12]/70 border border-[#EEEFE9]/[0.07] rounded-lg p-2.5"
                  >
                    <div className="font-display font-bold text-sm text-[#EEEFE9] leading-tight">
                      {stat.value}
                    </div>
                    <div className="text-[10px] text-[#9298A2] leading-snug mt-0.5">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Engineering highlight */}
            {project.engineeringHighlight && (
              <div className="bg-[#0D0F12]/65 border border-[#EEEFE9]/[0.06] p-3 mb-4 rounded-lg">
                <p className="text-xs text-[#9298A2] leading-relaxed">
                  {project.engineeringHighlight}
                </p>
              </div>
            )}

            {/* Concise key features list for primary pair */}
            {project.highlights && project.highlights.length > 0 && (
              <ul className="space-y-1.5 mb-5 text-xs text-[#9298A2]">
                {project.highlights.slice(0, 4).map(point => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-[#BAF85B] shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-5">
              {project.tags.slice(0, isProminent ? 7 : 5).map(tag => (
                <span key={tag} className="tech-tag">{tag}</span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-[#EEEFE9]/[0.07] flex items-center gap-2 flex-wrap">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex-1 justify-center text-xs py-2"
              >
                <ExternalLink size={12} />
                {project.demoLabel ?? 'Live Demo'}
              </a>
            )}
            {project.npmUrl && (
              <a
                href={project.npmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary justify-center text-xs py-2 px-3.5"
                title="View on npm"
              >
                <Package size={13} />
                <span>npm</span>
                <ArrowUpRight size={11} />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn-secondary justify-center text-xs py-2 ${
                  project.demoUrl ? 'px-3.5' : 'flex-1'
                }`}
                title="View GitHub Repository"
              >
                <Github size={13} />
                <span>{project.githubLabel ?? 'Repo'}</span>
                <ArrowUpRight size={11} />
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
};

export default ProjectCard;
