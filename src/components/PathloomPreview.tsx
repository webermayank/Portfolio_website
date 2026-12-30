import React from 'react';

const NODES = [
  { x: 18, y: 28, w: 78, label: 'index.ts', type: 'entry', accent: true },
  { x: 142, y: 16, w: 86, label: 'parser.ts', type: 'ast', accent: false },
  { x: 142, y: 68, w: 86, label: 'sqlite.ts', type: 'db', accent: false },
  { x: 142, y: 120, w: 86, label: 'fts5.ts', type: 'search', accent: false },
  { x: 274, y: 36, w: 94, label: 'graph.tsx', type: 'ui', accent: true },
  { x: 274, y: 98, w: 94, label: 'explain.ts', type: 'ai', accent: false },
];

const EDGES = [
  { x1: 96, y1: 42, x2: 142, y2: 30, active: true },
  { x1: 96, y1: 42, x2: 142, y2: 82, active: true },
  { x1: 96, y1: 42, x2: 142, y2: 134, active: false },
  { x1: 228, y1: 30, x2: 274, y2: 50, active: true },
  { x1: 228, y1: 82, x2: 274, y2: 50, active: false },
  { x1: 228, y1: 82, x2: 274, y2: 112, active: false },
  { x1: 228, y1: 134, x2: 274, y2: 112, active: true },
];

const PathloomPreview: React.FC = () => {
  return (
    <div
      className="relative w-full h-full bg-[#0D0F12] overflow-hidden select-none flex items-center justify-center"
      aria-label="Pathloom interactive dependency graph preview"
    >
      {/* Faint grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(238,239,233,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(238,239,233,0.035) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Soft lime glow */}
      <div
        aria-hidden="true"
        className="absolute right-8 top-6 w-40 h-40 rounded-full bg-[#BAF85B]/[0.1] blur-[48px]"
      />

      {/* Graph SVG */}
      <svg
        viewBox="0 0 386 164"
        className="relative z-10 w-full h-full max-h-[210px] px-4 transition-transform duration-700 group-hover:scale-[1.03]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {EDGES.map((edge, idx) => {
          const cx = (edge.x1 + edge.x2) / 2;
          return (
            <path
              key={idx}
              d={`M ${edge.x1} ${edge.y1} C ${cx} ${edge.y1}, ${cx} ${edge.y2}, ${edge.x2} ${edge.y2}`}
              stroke={edge.active ? 'rgba(186, 248, 91, 0.55)' : 'rgba(238, 239, 233, 0.16)'}
              strokeWidth={edge.active ? 1.4 : 1}
              strokeDasharray={edge.active ? undefined : '3 3'}
            />
          );
        })}

        {NODES.map(node => (
          <g key={node.label} transform={`translate(${node.x}, ${node.y})`}>
            <rect
              width={node.w}
              height="28"
              rx="6"
              fill="#191D23"
              stroke={node.accent ? 'rgba(186, 248, 91, 0.55)' : 'rgba(238, 239, 233, 0.14)'}
              strokeWidth="1"
            />
            <circle
              cx="11"
              cy="14"
              r="3"
              fill={node.accent ? '#BAF85B' : '#9298A2'}
            />
            <text
              x="20"
              y="17.5"
              fill="#EEEFE9"
              fontSize="9.5"
              fontFamily="'Fira Code', monospace"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>

      {/* Subtle corner CLI cue */}
      <div className="absolute bottom-3 left-4 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#191D23]/90 border border-[#EEEFE9]/10 font-mono text-[10px] text-[#9298A2]">
        <span className="text-[#BAF85B]">$</span>
        <span>npx @pathloom/cli</span>
      </div>
    </div>
  );
};

export default PathloomPreview;
