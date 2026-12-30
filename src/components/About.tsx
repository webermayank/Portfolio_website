import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Trophy, Award, ExternalLink, Code2, Users, CheckCircle2 } from 'lucide-react';

const CP_PROFILES = [
  {
    platform: 'LeetCode',
    title: 'Knight Badge',
    rating: '1784 Rating · 600+ Solved',
    meta: 'Top 5% Global',
    href: 'https://leetcode.com/u/MayankVerma123/',
  },
  {
    platform: 'CodeChef',
    title: '4★ Rating',
    rating: '1800+ Peak',
    meta: 'Division 1 Competitor',
    href: 'https://www.codechef.com/users/spry_trick_11',
  },
  {
    platform: 'Codeforces',
    title: 'Specialist',
    rating: '1450+ Rating',
    meta: 'Algorithmic Speed',
    href: 'https://codeforces.com/profile/mayankkverma4',
  },
];

const ACHIEVEMENTS = [
  {
    title: 'Smart India Hackathon 2024 Finalist',
    subtitle: 'National Geolocation Attendance System',
    description:
      'Led the engineering team that qualified for the national finals of SIH 2024, building an automated geolocation-based attendance tracking platform with tamper-proof geofencing.',
    tag: 'National Finalist',
  },
  {
    title: 'MUJ Hackathon — Round 3 Finalist',
    subtitle: 'RAG-Powered AI Legal Companion (eVakeel)',
    description:
      'Designed and delivered a Retrieval-Augmented Generation legal research companion, advancing through rigorous multi-stage technical evaluations to Round 3.',
    tag: 'Hackathon R3',
  },
  {
    title: 'Web & Mentorship Lead — Axios Club',
    subtitle: 'Technical Leadership at IIIT Bhopal',
    description:
      'Mentored 100+ junior developers through 1:1 debugging and architectural reviews. Delivered 4 workshops to 200+ engineering peers on full-stack web and microservices.',
    tag: 'Campus Lead',
  },
  {
    title: 'Google Cloud Arcade 2025 — 12+ Badges',
    subtitle: 'Cloud Infrastructure & Vertex AI',
    description:
      'Completed 12+ hands-on skill badges covering Vertex AI, Cloud Run, BigQuery analytics, and Gemini API integration.',
    tag: 'Cloud Certified',
  },
];

const About: React.FC = () => {
  return (
    <section id="about" className="section-container border-t border-white/8">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <span className="section-label">Profile</span>
        <h2 className="section-title">Education & Achievements</h2>
        <p className="section-subtitle">
          Rigorous theoretical foundations in computer science paired with building open-source
          tools like Pathloom and Olive, competitive problem-solving, and national hackathon achievements.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* Left: Education & Competitive Programming */}
        <div className="lg:col-span-6 space-y-5">

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="card p-6"
          >
            <div className="flex items-center gap-2 text-[#B6FF00] text-xs font-medium mb-4">
              <GraduationCap size={14} />
              <span>2023 – 2027</span>
            </div>

            <h3 className="font-display text-lg font-semibold text-[#F5F5F5] mb-0.5">
              Indian Institute of Information Technology, Bhopal
            </h3>
            <div className="text-sm text-[#A0A0A0] mb-4">B.Tech in Computer Science</div>

            <p className="text-sm text-[#A0A0A0] leading-relaxed mb-5">
              Focusing on core systems engineering, data structures, cloud architectures, and applied AI.
              Building scalable software grounded in computer science principles.
            </p>

            <div className="border-t border-white/7 pt-4">
              <span className="text-[10px] text-[#555555] uppercase tracking-wide block mb-2.5">
                Relevant Coursework
              </span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  'Data Structures & Algorithms',
                  'System Design',
                  'Operating Systems',
                  'DBMS & SQL',
                  'Computer Networks',
                  'CI/CD Pipelines',
                  'API Architecture',
                ].map(course => (
                  <span key={course} className="tech-tag">{course}</span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Competitive Programming */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="card p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-xs font-medium text-[#F5F5F5]">
                <Code2 size={14} className="text-[#B6FF00]" />
                Competitive Programming
              </div>
              <span className="text-xs text-[#555555]">600+ problems solved</span>
            </div>

            <div className="space-y-2">
              {CP_PROFILES.map(cp => (
                <a
                  key={cp.platform}
                  href={cp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 bg-[#0C0C0C] border border-white/7 hover:border-white/14 transition-all group rounded-sm"
                >
                  <div>
                    <div className="font-medium text-sm text-[#F5F5F5] group-hover:text-white transition-colors">
                      {cp.platform} — {cp.title}
                    </div>
                    <div className="text-xs text-[#555555] mt-0.5">{cp.rating} · {cp.meta}</div>
                  </div>
                  <ExternalLink size={13} className="text-[#555555] group-hover:text-[#A0A0A0] transition-colors" />
                </a>
              ))}
            </div>
          </motion.div>

        </div>

        {/* Right: Achievements */}
        <div className="lg:col-span-6 space-y-4">
          <div className="text-xs font-medium text-[#F5F5F5] flex items-center gap-2 mb-2">
            <Trophy size={13} className="text-[#B6FF00]" />
            Hackathons & Leadership
          </div>

          {ACHIEVEMENTS.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
              className="card p-5 group"
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <h4 className="font-display font-semibold text-[#F5F5F5] text-sm group-hover:text-white transition-colors">
                    {item.title}
                  </h4>
                  <div className="text-xs text-[#B6FF00] mt-0.5">{item.subtitle}</div>
                </div>
                <span className="text-[10px] px-2 py-0.5 bg-[#B6FF00]/8 border border-[#B6FF00]/25 text-[#B6FF00] rounded-sm shrink-0 font-medium">
                  {item.tag}
                </span>
              </div>

              <p className="text-xs text-[#A0A0A0] leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>

    </section>
  );
};

export default About;
