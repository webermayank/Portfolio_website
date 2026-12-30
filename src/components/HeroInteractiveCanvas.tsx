import React, { useEffect, useRef, useState } from 'react';

interface NodeItem {
  id: string;
  name: string;
  category: string;
  x: number;
  y: number;
  z: number;
  targetX: number;
  targetY: number;
  vx: number;
  vy: number;
  radius: number;
  pulse: number;
}

const NODES_DATA = [
  { id: 'olive', name: 'OLIVE // CORE', category: 'FLAGSHIP', radius: 10 },
  { id: 'nestjs', name: 'NestJS Microservices', category: 'BACKEND', radius: 6 },
  { id: 'postgres', name: 'PostgreSQL (Neon)', category: 'DATABASE', radius: 7 },
  { id: 'redis', name: 'Redis Pub/Sub', category: 'CACHE', radius: 6 },
  { id: 'docker', name: 'Docker / Cloud Run', category: 'INFRA', radius: 7 },
  { id: 'websocket', name: 'WebSocket Gateway', category: 'REALTIME', radius: 6 },
  { id: 'vertex', name: 'Vertex AI Gemini', category: 'AI_MODELS', radius: 7 },
  { id: 'geospatial', name: 'Spatial Indexing', category: 'DATA', radius: 6 },
  { id: 'fastapi', name: 'FastAPI Telemetry', category: 'BACKEND', radius: 5 },
  { id: 'react', name: 'React / Next.js', category: 'FRONTEND', radius: 6 },
  { id: 'security', name: 'RBAC & JWT Rotation', category: 'AUTH', radius: 5 },
];

export const HeroInteractiveCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredNode, setHoveredNode] = useState<NodeItem | null>(null);
  const [telemetry, setTelemetry] = useState({ x: 0, y: 0, fps: 60, status: 'SYNCED' });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = container.clientWidth);
    let height = (canvas.height = container.clientHeight);

    const mouse = {
      x: width * 0.5,
      y: height * 0.5,
      targetX: width * 0.5,
      targetY: height * 0.5,
      isHovered: false,
      clickPulse: 0,
    };

    // Initialize nodes in 3D orbit
    const nodes: NodeItem[] = NODES_DATA.map((d, i) => {
      const angle = (i / NODES_DATA.length) * Math.PI * 2;
      const dist = i === 0 ? 0 : 80 + (i % 3) * 60;
      return {
        id: d.id,
        name: d.name,
        category: d.category,
        x: width * 0.5 + Math.cos(angle) * dist,
        y: height * 0.5 + Math.sin(angle) * dist,
        z: Math.sin(angle) * 50,
        targetX: width * 0.5 + Math.cos(angle) * dist,
        targetY: height * 0.5 + Math.sin(angle) * dist,
        vx: 0,
        vy: 0,
        radius: d.radius,
        pulse: Math.random() * Math.PI * 2,
      };
    });

    // Handle Resize
    const handleResize = () => {
      if (!container || !canvas) return;
      width = canvas.width = container.clientWidth;
      height = canvas.height = container.clientHeight;
      // Re-anchor center
      nodes.forEach((node, i) => {
        const angle = (i / NODES_DATA.length) * Math.PI * 2;
        const dist = i === 0 ? 0 : 90 + (i % 3) * 55;
        node.targetX = width * 0.5 + Math.cos(angle) * dist;
        node.targetY = height * 0.5 + Math.sin(angle) * dist;
      });
    };

    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
      mouse.isHovered = true;

      setTelemetry(prev => ({
        ...prev,
        x: Math.round(mouse.targetX),
        y: Math.round(mouse.targetY),
      }));

      // Check hover on nodes
      let foundHover: NodeItem | null = null;
      for (const node of nodes) {
        const dx = node.x - mouse.targetX;
        const dy = node.y - mouse.targetY;
        if (Math.hypot(dx, dy) < node.radius + 14) {
          foundHover = node;
          break;
        }
      }
      setHoveredNode(foundHover);
    };

    const handleMouseLeave = () => {
      mouse.isHovered = false;
      mouse.targetX = width * 0.5;
      mouse.targetY = height * 0.5;
      setHoveredNode(null);
    };

    const handleClick = () => {
      mouse.clickPulse = 1.0;
      // Apply burst to surrounding nodes
      nodes.forEach(n => {
        const dx = n.x - mouse.targetX;
        const dy = n.y - mouse.targetY;
        const dist = Math.hypot(dx, dy) || 1;
        const force = Math.max(0, 140 - dist) / 10;
        n.vx += (dx / dist) * force;
        n.vy += (dy / dist) * force;
      });
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);
    container.addEventListener('click', handleClick);

    let angleGlobal = 0;
    let lastTime = performance.now();
    let frameCount = 0;

    const render = (time: number) => {
      // FPS measurement
      frameCount++;
      if (time - lastTime >= 1000) {
        setTelemetry(prev => ({ ...prev, fps: frameCount }));
        frameCount = 0;
        lastTime = time;
      }

      ctx.clearRect(0, 0, width, height);

      // Smooth mouse lerp
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;
      if (mouse.clickPulse > 0.01) {
        mouse.clickPulse *= 0.92;
      } else {
        mouse.clickPulse = 0;
      }

      angleGlobal += 0.003;

      // Draw radar / cyber rings
      const centerX = width * 0.5 + (mouse.x - width * 0.5) * 0.15;
      const centerY = height * 0.5 + (mouse.y - height * 0.5) * 0.15;

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;

      // Concentric rings
      [90, 160, 230, 300].forEach(r => {
        ctx.beginPath();
        ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Axis crosshairs
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.beginPath();
      ctx.moveTo(centerX - 320, centerY);
      ctx.lineTo(centerX + 320, centerY);
      ctx.moveTo(centerX, centerY - 320);
      ctx.lineTo(centerX, centerY + 320);
      ctx.stroke();

      // Click shockwave ring
      if (mouse.clickPulse > 0) {
        ctx.save();
        ctx.strokeStyle = `rgba(182, 255, 0, ${mouse.clickPulse * 0.8})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, (1 - mouse.clickPulse) * 160, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Update and draw connections
      for (let i = 0; i < nodes.length; i++) {
        const n1 = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const dist = Math.hypot(n1.x - n2.x, n1.y - n2.y);
          if (dist < 180) {
            const alpha = (1 - dist / 180) * 0.25;
            ctx.strokeStyle = i === 0 || j === 0
              ? `rgba(182, 255, 0, ${alpha * 1.5})`
              : `rgba(255, 255, 255, ${alpha * 0.8})`;
            ctx.lineWidth = i === 0 || j === 0 ? 1.5 : 0.8;
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();
          }
        }
      }

      // Update and render nodes
      nodes.forEach((node, i) => {
        node.pulse += 0.04;

        if (i === 0) {
          // Central Olive Core
          node.x += (centerX - node.x) * 0.08 + node.vx;
          node.y += (centerY - node.y) * 0.08 + node.vy;
        } else {
          // Orbiting satellites
          const baseAngle = (i / NODES_DATA.length) * Math.PI * 2 + angleGlobal;
          const dist = 110 + (i % 3) * 55;
          const tx = centerX + Math.cos(baseAngle) * dist;
          const ty = centerY + Math.sin(baseAngle) * dist * 0.75;

          // Pull to target with spring
          node.x += (tx - node.x) * 0.05 + node.vx;
          node.y += (ty - node.y) * 0.05 + node.vy;
        }

        // Damping
        node.vx *= 0.88;
        node.vy *= 0.88;

        const isCore = i === 0;
        const isHovered = hoveredNode?.id === node.id;
        const pulseVal = Math.sin(node.pulse);

        // Outer glow
        ctx.save();
        if (isCore || isHovered) {
          ctx.shadowColor = '#B6FF00';
          ctx.shadowBlur = isCore ? 24 : 16;
          ctx.fillStyle = '#B6FF00';
        } else {
          ctx.shadowColor = 'rgba(182, 255, 0, 0.3)';
          ctx.shadowBlur = 8;
          ctx.fillStyle = i % 2 === 0 ? '#B6FF00' : '#FFFFFF';
        }

        // Draw node
        ctx.beginPath();
        const r = node.radius + (isHovered ? 3 : 0) + pulseVal * 0.6;
        ctx.arc(node.x, node.y, Math.max(2, r), 0, Math.PI * 2);
        ctx.fill();

        // Node ring
        ctx.strokeStyle = isCore ? '#B6FF00' : 'rgba(255, 255, 255, 0.4)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(node.x, node.y, r + 4 + pulseVal * 1.5, 0, Math.PI * 2);
        ctx.stroke();

        // Node label
        ctx.restore();
        ctx.save();
        ctx.font = isCore ? 'bold 11px "Space Grotesk", sans-serif' : '10px "Fira Code", monospace';
        ctx.fillStyle = isCore ? '#B6FF00' : isHovered ? '#FFFFFF' : '#8A8A93';
        ctx.fillText(node.name, node.x + r + 6, node.y + 4);

        if (isHovered) {
          ctx.font = '8px "Fira Code", monospace';
          ctx.fillStyle = '#B6FF00';
          ctx.fillText(`[${node.category}]`, node.x + r + 6, node.y + 16);
        }
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      container.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[450px] lg:h-[620px] bg-[#070709] border border-white/10 overflow-hidden select-none bracket-tl bracket-br"
    >
      {/* Background HUD Matrix Grid */}
      <div className="absolute inset-0 cyber-grid-bg opacity-30 pointer-events-none" />

      {/* Canvas */}
      <canvas ref={canvasRef} className="w-full h-full block cursor-crosshair" />

      {/* Top Left HUD Telemetry */}
      <div className="absolute top-4 left-4 pointer-events-none font-mono text-[10px] tracking-wider text-[#A0A0AB] space-y-1">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#B6FF00] animate-pulse" />
          <span className="text-[#B6FF00] font-semibold">ENGINE_TOPOLOGY // V2.6</span>
        </div>
        <div className="text-white/60">PHYSICS: 60FPS CONST_DAMPING</div>
        <div className="text-white/40">INTERACTIVE: HOVER // CLICK TO EMIT BURST</div>
      </div>

      {/* Top Right HUD Telemetry */}
      <div className="absolute top-4 right-4 pointer-events-none font-mono text-[10px] tracking-widest text-right text-[#A0A0AB] space-y-1">
        <div className="text-[#B6FF00]">SYS_LATENCY: 12ms</div>
        <div className="text-white/50">NODES_ACTIVE: 11</div>
        <div className="text-white/30">CORD: {telemetry.x},{telemetry.y}</div>
      </div>

      {/* Bottom Center Node Inspector Overlay */}
      {hoveredNode && (
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-[#0E0E14] border border-[#B6FF00] px-4 py-2 font-mono text-xs flex items-center gap-3 shadow-[0_0_20px_rgba(182,255,0,0.25)] transition-all">
          <span className="w-2 h-2 bg-[#B6FF00]" />
          <span className="text-white font-bold">{hoveredNode.name}</span>
          <span className="text-[#B6FF00] text-[10px]">[{hoveredNode.category}]</span>
          <span className="text-white/40 text-[10px]">ACTIVE COMPONENT</span>
        </div>
      )}

      {/* Bottom Left Watermark */}
      <div className="absolute bottom-3 left-4 pointer-events-none font-mono text-[9px] tracking-widest text-white/20">
        MAYANK_VERMA // DISTRIBUTED ARCHITECTURE MATRIX
      </div>
    </div>
  );
};

export default HeroInteractiveCanvas;
