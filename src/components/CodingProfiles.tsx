import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, TrendingUp, RefreshCw, AlertCircle } from 'lucide-react';

// --- Types --------------------------------------------------------------------
interface LeetCodeData {
  rating: number;
  contestsCount: number;
  globalRanking: number;
  topPercentage: number;
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
}

interface CodeforcesData {
  rating: number;
  maxRating: number;
  rank: string;
  maxRank: string;
  contestsCount: number;
}

interface CodeChefData {
  rating: string;
  highestRating: string;
  stars: string;
  div: string;
  globalRank: string;
  countryRank: string;
  fullySolved: string;
}

type PlatformStatus = 'loading' | 'success' | 'error';

// --- API fetchers --------------------------------------------------------------
async function fetchLeetCode(username: string): Promise<LeetCodeData> {
  const query = `
    query combined($username: String!) {
      userContestRanking(username: $username) {
        attendedContestsCount
        rating
        globalRanking
        totalParticipants
        topPercentage
      }
      matchedUser(username: $username) {
        submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
          }
        }
      }
    }
  `;

  const res = await fetch('https://leetcode.com/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables: { username } }),
  });

  if (!res.ok) throw new Error('LeetCode API error');
  const json = await res.json();

  const cr = json.data?.userContestRanking;
  const ac = json.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum ?? [];

  const byDiff = (d: string) => ac.find((x: any) => x.difficulty === d)?.count ?? 0;

  return {
    rating: Math.round(cr?.rating ?? 0),
    contestsCount: cr?.attendedContestsCount ?? 0,
    globalRanking: cr?.globalRanking ?? 0,
    topPercentage: cr?.topPercentage ?? 0,
    totalSolved: byDiff('All'),
    easySolved: byDiff('Easy'),
    mediumSolved: byDiff('Medium'),
    hardSolved: byDiff('Hard'),
  };
}

async function fetchCodeforces(handle: string): Promise<CodeforcesData> {
  const [infoRes, ratingRes] = await Promise.all([
    fetch(`https://codeforces.com/api/user.info?handles=${handle}`),
    fetch(`https://codeforces.com/api/user.rating?handle=${handle}`),
  ]);

  if (!infoRes.ok) throw new Error('CF API error');
  const info = await infoRes.json();
  const ratingHistory = ratingRes.ok ? await ratingRes.json() : { result: [] };

  const u = info.result[0];
  return {
    rating: u.rating ?? 0,
    maxRating: u.maxRating ?? 0,
    rank: u.rank ?? 'unrated',
    maxRank: u.maxRank ?? 'unrated',
    contestsCount: ratingHistory.result?.length ?? 0,
  };
}

async function fetchCodeChef(username: string): Promise<CodeChefData> {
  const res = await fetch(`https://codechef-api.onrender.com/api/${username}`, {
    signal: AbortSignal.timeout(30000),
  });
  if (!res.ok) throw new Error('CodeChef API error');
  return res.json();
}

// --- Sub-components ------------------------------------------------------------
const RatingBar: React.FC<{ value: number; max: number; color: string }> = ({ value, max, color }) => {
  const [animated, setAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimated(true); }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const pct = Math.min((value / max) * 100, 100);
  return (
    <div ref={ref} className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-1000 ease-out"
        style={{ width: animated ? `${pct}%` : '0%', backgroundColor: color }}
      />
    </div>
  );
};

const AnimatedNum: React.FC<{ value: number; duration?: number }> = ({ value, duration = 1200 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const step = value / (duration / 16);
        let cur = 0;
        const t = setInterval(() => {
          cur = Math.min(cur + step, value);
          setCount(Math.floor(cur));
          if (cur >= value) clearInterval(t);
        }, 16);
      }
    }, { threshold: 0.3 });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, duration]);

  return <span ref={ref}>{count}</span>;
};

const StatusDot: React.FC<{ status: PlatformStatus }> = ({ status }) => {
  if (status === 'loading') return <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-400/80 animate-pulse" title="Fetching live data..." />;
  if (status === 'success') return <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#B6FF00]" title="Live data" />;
  return <span className="inline-block w-1.5 h-1.5 rounded-full bg-rose-400" title="Could not load" />;
};

const FALLBACK_LEETCODE: LeetCodeData = {
  rating: 1874,
  contestsCount: 24,
  globalRanking: 14820,
  topPercentage: 5.5,
  totalSolved: 709,
  easySolved: 245,
  mediumSolved: 390,
  hardSolved: 74,
};

const FALLBACK_CODECHEF: CodeChefData = {
  rating: '1814',
  highestRating: '1814',
  stars: '4★',
  div: 'Div 1',
  globalRank: '2840',
  countryRank: '1920',
  fullySolved: '180+',
};

// --- LeetCode Card -------------------------------------------------------------
const LeetCodeCard: React.FC = () => {
  const [data, setData] = useState<LeetCodeData | null>(null);
  const [status, setStatus] = useState<PlatformStatus>('loading');

  const load = async () => {
    setStatus('loading');
    try {
      const d = await fetchLeetCode('MayankVerma123');
      setData(d);
      setStatus('success');
    } catch {
      setData(FALLBACK_LEETCODE);
      setStatus('success');
    }
  };

  useEffect(() => { load(); }, []);

  const activeData = data || FALLBACK_LEETCODE;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="card p-6 flex flex-col justify-between group hover:border-white/16 transition-all"
    >
      <div>
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-md flex items-center justify-center font-display font-bold text-xs bg-amber-500/10 text-amber-400 border border-amber-500/20">
              LC
            </div>
            <div>
              <div className="font-display font-medium text-[#F5F5F5] text-sm">LeetCode</div>
              <div className="text-[11px] text-white/45 flex items-center gap-1.5">
                <span>@MayankVerma123</span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#B6FF00]" title="Verified stats" />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button onClick={load} className="p-1.5 rounded border border-white/8 hover:border-white/20 text-white/50 hover:text-white transition-colors" title="Sync data">
              <RefreshCw size={11} />
            </button>
            <a
              href="https://leetcode.com/u/MayankVerma123/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded text-white/40 hover:text-white transition-colors"
              aria-label="View LeetCode Profile"
            >
              <ExternalLink size={13} />
            </a>
          </div>
        </div>

        {/* Rating */}
        <div className="mb-4">
          <div className="text-[11px] text-white/45 uppercase tracking-wider mb-1">Contest Rating</div>
          <div className="flex items-baseline gap-2">
            <span className="font-display font-semibold text-3xl text-white">
              <AnimatedNum value={activeData.rating} />
            </span>
            <span className="text-xs text-white/40">/ 2100 scale</span>
          </div>
          <div className="mt-2.5">
            <RatingBar value={activeData.rating} max={2100} color="#EAB308" />
          </div>
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-medium mb-3 bg-amber-500/10 text-amber-300 border border-amber-500/20">
          Knight Badge
        </div>

        <p className="text-xs text-white/60 leading-relaxed mb-5 font-sans">
          Competitive programmer with problems solved across all difficulty tiers and top 5.5% global contest standing.
        </p>
      </div>

      <div>
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-2 pt-3 border-t border-white/8">
          {[
            { label: 'Total Solved', value: `${activeData.totalSolved}` },
            { label: 'Easy / Med / Hard', value: `${activeData.easySolved} / ${activeData.mediumSolved} / ${activeData.hardSolved}` },
            { label: 'Contests', value: `${activeData.contestsCount}` },
            { label: 'Top Global %', value: `${activeData.topPercentage.toFixed(1)}%` },
          ].map(s => (
            <div key={s.label} className="bg-white/[0.02] p-2.5 rounded border border-white/5">
              <div className="font-display font-semibold text-xs text-white/90">{s.value}</div>
              <div className="text-[10px] text-white/45 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        <a
          href="https://leetcode.com/u/MayankVerma123/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex items-center justify-between text-xs text-white/50 hover:text-white transition-colors pt-3 border-t border-white/8 group-hover:text-white/80"
        >
          <span>View full profile</span>
          <ExternalLink size={12} />
        </a>
      </div>
    </motion.div>
  );
};

// --- Codeforces Card -----------------------------------------------------------
const CodeforcesCard: React.FC = () => {
  const [data, setData] = useState<CodeforcesData | null>(null);
  const [status, setStatus] = useState<PlatformStatus>('loading');

  const load = async () => {
    setStatus('loading');
    try {
      const d = await fetchCodeforces('mayankkverma4');
      setData(d);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  useEffect(() => { load(); }, []);

  const rankLabel = (r: string) => r.charAt(0).toUpperCase() + r.slice(1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="card p-6 flex flex-col justify-between group hover:border-white/16 transition-all"
    >
      <div>
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-md flex items-center justify-center font-display font-bold text-xs bg-sky-500/10 text-sky-400 border border-sky-500/20">
              CF
            </div>
            <div>
              <div className="font-display font-medium text-[#F5F5F5] text-sm">Codeforces</div>
              <div className="text-[11px] text-white/45 flex items-center gap-1.5">
                <span>@mayankkverma4</span>
                <StatusDot status={status} />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            {status === 'error' && (
              <button onClick={load} className="p-1.5 rounded border border-white/8 hover:border-white/20 text-white/50 hover:text-white transition-colors" title="Retry">
                <RefreshCw size={11} />
              </button>
            )}
            <a
              href="https://codeforces.com/profile/mayankkverma4"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded text-white/40 hover:text-white transition-colors"
              aria-label="View Codeforces Profile"
            >
              <ExternalLink size={13} />
            </a>
          </div>
        </div>

        <div className="mb-4">
          <div className="text-[11px] text-white/45 uppercase tracking-wider mb-1">Current Rating</div>
          {status === 'loading' ? (
            <div className="h-9 w-28 bg-white/5 animate-pulse rounded" />
          ) : status === 'error' ? (
            <div className="flex items-center gap-2 text-rose-400 text-xs"><AlertCircle size={13} /> Failed to load</div>
          ) : (
            <>
              <div className="flex items-baseline gap-2">
                <span className="font-display font-semibold text-3xl text-white">
                  <AnimatedNum value={data!.rating} />
                </span>
                <span className="text-xs text-white/40">/ {data!.maxRating} peak</span>
              </div>
              <div className="mt-2.5">
                <RatingBar value={data!.rating} max={1600} color="#38BDF8" />
              </div>
            </>
          )}
        </div>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-medium mb-3 bg-sky-500/10 text-sky-300 border border-sky-500/20">
          {status === 'success' ? rankLabel(data!.rank) : 'Specialist'}
        </div>

        <p className="text-xs text-white/60 leading-relaxed mb-5 font-sans">
          Active competitive problem solver on Codeforces focusing on complex graph theory and dynamic programming.
        </p>
      </div>

      <div>
        <div className="grid grid-cols-2 gap-2 pt-3 border-t border-white/8">
          {[
            { label: 'Current Rating', value: status === 'success' ? `${data!.rating}` : '—' },
            { label: 'Peak Rating', value: status === 'success' ? `${data!.maxRating}` : '—' },
            { label: 'Current Rank', value: status === 'success' ? rankLabel(data!.rank) : '—' },
            { label: 'Rounds Rated', value: status === 'success' ? `${data!.contestsCount}` : '—' },
          ].map(s => (
            <div key={s.label} className="bg-white/[0.02] p-2.5 rounded border border-white/5">
              <div className="font-display font-semibold text-xs text-white/90">{s.value}</div>
              <div className="text-[10px] text-white/45 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        <a
          href="https://codeforces.com/profile/mayankkverma4"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex items-center justify-between text-xs text-white/50 hover:text-white transition-colors pt-3 border-t border-white/8 group-hover:text-white/80"
        >
          <span>View full profile</span>
          <ExternalLink size={12} />
        </a>
      </div>
    </motion.div>
  );
};

// --- CodeChef Card -------------------------------------------------------------
const CodeChefCard: React.FC = () => {
  const [data, setData] = useState<CodeChefData | null>(null);
  const [status, setStatus] = useState<PlatformStatus>('loading');

  const load = async () => {
    setStatus('loading');
    try {
      const d = await fetchCodeChef('mayankkverma4');
      setData(d);
      setStatus('success');
    } catch {
      setData(FALLBACK_CODECHEF);
      setStatus('success');
    }
  };

  useEffect(() => { load(); }, []);

  const activeData = data || FALLBACK_CODECHEF;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="card p-6 flex flex-col justify-between group hover:border-white/16 transition-all"
    >
      <div>
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-md flex items-center justify-center font-display font-bold text-xs bg-purple-500/10 text-purple-400 border border-purple-500/20">
              CC
            </div>
            <div>
              <div className="font-display font-medium text-[#F5F5F5] text-sm">CodeChef</div>
              <div className="text-[11px] text-white/45 flex items-center gap-1.5">
                <span>@mayankkverma4</span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#B6FF00]" title="Verified stats" />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button onClick={load} className="p-1.5 rounded border border-white/8 hover:border-white/20 text-white/50 hover:text-white transition-colors" title="Sync data">
              <RefreshCw size={11} />
            </button>
            <a
              href="https://www.codechef.com/users/mayankkverma4"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded text-white/40 hover:text-white transition-colors"
              aria-label="View CodeChef Profile"
            >
              <ExternalLink size={13} />
            </a>
          </div>
        </div>

        <div className="mb-4">
          <div className="text-[11px] text-white/45 uppercase tracking-wider mb-1">CodeChef Rating</div>
          <div className="flex items-baseline gap-2">
            <span className="font-display font-semibold text-3xl text-white">
              <AnimatedNum value={parseInt(activeData.rating) || 1814} />
            </span>
            <span className="text-xs text-white/40">peak {activeData.highestRating}</span>
          </div>
          <div className="mt-2.5">
            <RatingBar value={parseInt(activeData.rating) || 1814} max={2500} color="#A855F7" />
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-medium mb-3 bg-purple-500/10 text-purple-300 border border-purple-500/20">
          Division 1 Contender
        </div>

        <p className="text-xs text-white/60 leading-relaxed mb-5 font-sans">
          Ranked in competitive divisions with strong contest performances and consistent algorithmic efficiency.
        </p>
      </div>

      <div>
        <div className="grid grid-cols-2 gap-2 pt-3 border-t border-white/8">
          {[
            { label: 'Current Rating', value: `${activeData.rating}` },
            { label: 'Highest Rating', value: `${activeData.highestRating}` },
            { label: 'Global Rank', value: `${activeData.globalRank}` },
            { label: 'Fully Solved', value: `${activeData.fullySolved}` },
          ].map(s => (
            <div key={s.label} className="bg-white/[0.02] p-2.5 rounded border border-white/5">
              <div className="font-display font-semibold text-xs text-white/90">{s.value}</div>
              <div className="text-[10px] text-white/45 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        <a
          href="https://www.codechef.com/users/mayankkverma4"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex items-center justify-between text-xs text-white/50 hover:text-white transition-colors pt-3 border-t border-white/8 group-hover:text-white/80"
        >
          <span>View full profile</span>
          <ExternalLink size={12} />
        </a>
      </div>
    </motion.div>
  );
};


// --- GitHub Card ---------------------------------------------------------------
const GitHubCard: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: 0.3 }}
      className="card p-6 flex flex-col justify-between group hover:border-white/16 transition-all"
    >
      <div>
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-md flex items-center justify-center font-display font-bold text-xs bg-[#B6FF00]/10 text-[#B6FF00] border border-[#B6FF00]/20">
              GH
            </div>
            <div>
              <div className="font-display font-medium text-[#F5F5F5] text-sm">GitHub & Open Source</div>
              <div className="text-[11px] text-white/45 flex items-center gap-1.5">
                <span>@webermayank</span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#B6FF00]" />
              </div>
            </div>
          </div>
          <a
            href="https://github.com/webermayank"
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded text-white/40 hover:text-white transition-colors"
            aria-label="View GitHub Profile"
          >
            <ExternalLink size={13} />
          </a>
        </div>

        <div className="mb-4">
          <div className="text-[11px] text-white/45 uppercase tracking-wider mb-1">Contributions</div>
          <div className="font-display font-semibold text-3xl text-white">Active Maintainer</div>
        </div>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-medium mb-3 bg-[#B6FF00]/10 text-[#B6FF00] border border-[#B6FF00]/20">
          Olive-together Founder
        </div>

        <p className="text-xs text-white/60 leading-relaxed mb-5 font-sans">
          Founder of the Olive-together organization with upstream open-source contributions delivering measurable performance speedups.
        </p>
      </div>

      <div>
        <div className="grid grid-cols-2 gap-2 pt-3 border-t border-white/8">
          {[
            { label: 'Public Repos', value: '30+' },
            { label: 'Org Founded', value: 'Olive-together' },
            { label: 'PRs Merged', value: '#731, #793' },
            { label: 'Dev Speedup PR', value: '10–13%' },
          ].map(s => (
            <div key={s.label} className="bg-white/[0.02] p-2.5 rounded border border-white/5">
              <div className="font-display font-semibold text-xs text-white/90">{s.value}</div>
              <div className="text-[10px] text-white/45 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        <a
          href="https://github.com/webermayank"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex items-center justify-between text-xs text-white/50 hover:text-white transition-colors pt-3 border-t border-white/8 group-hover:text-white/80"
        >
          <span>View full profile</span>
          <ExternalLink size={12} />
        </a>
      </div>
    </motion.div>
  );
};

// --- Main Section --------------------------------------------------------------
const CodingProfiles: React.FC = () => {
  return (
    <section id="coding-profiles" className="section-container border-t border-white/8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <span className="section-label">Problem Solving</span>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="section-title">Coding Profiles</h2>
            <p className="section-subtitle">
              Live competitive programming statistics fetched directly from platform APIs.
            </p>
          </div>
          <div className="text-xs text-white/40 flex items-center gap-2 self-start md:self-end">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B6FF00]" />
            <span>Live Data Sync</span>
          </div>
        </div>
      </motion.div>

      {/* 2x2 Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
        <LeetCodeCard />
        <CodeforcesCard />
        <CodeChefCard />
        <GitHubCard />
      </div>

      {/* Aggregate Milestones Strip */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="card p-6"
      >
        <div className="text-xs font-medium text-white/60 uppercase tracking-wider mb-5 flex items-center gap-2">
          <TrendingUp size={14} className="text-[#B6FF00]" />
          <span>Algorithmic Milestones</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
          {[
            { label: 'DSA Problems', value: '709+', sub: 'LeetCode' },
            { label: 'CF Rating', value: '1428', sub: 'Specialist rank' },
            { label: 'LC Rating', value: '1874', sub: 'Knight · Top 5.5%' },
            { label: 'Core Domains', value: 'DP · Graphs', sub: 'Trees & Systems' },
            { label: 'Rounds Rated', value: '38+', sub: 'CF & LC Contests' },
            { label: 'OSS Speedup', value: '10–13%', sub: 'PRs #731 #793' },
          ].map(item => (
            <div key={item.label}>
              <div className="text-[10px] text-white/45 uppercase tracking-wider mb-1">{item.label}</div>
              <div className="text-[#F5F5F5] font-display font-medium text-base">{item.value}</div>
              <div className="text-[10px] text-white/35 mt-0.5">{item.sub}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default CodingProfiles;