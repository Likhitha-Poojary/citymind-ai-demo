import React, { useState, useEffect, useRef } from 'react';
import { Box, Play, Pause, AlertTriangle } from 'lucide-react';

export const DigitalTwin: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  // Simulation state variables
  const [traffic, setTraffic] = useState(45);
  const [flood, setFlood] = useState(20);
  const [garbage, setGarbage] = useState(30);
  const [weather, setWeather] = useState(60); // temperature/heat
  const [population, setPopulation] = useState(75);

  const angleRef = useRef(0);

  // 3D City building coordinate layouts
  const buildings = useRef([
    // Row 1
    { x: -60, z: -60, w: 25, h: 70, d: 25 },
    { x: -20, z: -60, w: 20, h: 110, d: 20 },
    { x: 20, z: -60, w: 30, h: 60, d: 30 },
    { x: 60, z: -60, w: 25, h: 90, d: 25 },
    // Row 2
    { x: -60, z: -20, w: 20, h: 95, d: 20 },
    { x: -20, z: -20, w: 25, h: 140, d: 25 }, // Center tall building
    { x: 20, z: -20, w: 20, h: 80, d: 20 },
    { x: 60, z: -20, w: 25, h: 105, d: 25 },
    // Row 3
    { x: -60, z: 20, w: 30, h: 50, d: 30 },
    { x: -20, z: 20, w: 20, h: 85, d: 20 },
    { x: 20, z: 20, w: 25, h: 115, d: 25 },
    { x: 60, z: 20, w: 20, h: 70, d: 20 },
    // Row 4
    { x: -60, z: 60, w: 25, h: 80, d: 25 },
    { x: -20, z: 60, w: 30, h: 60, d: 30 },
    { x: 20, z: 60, w: 20, h: 100, d: 20 },
    { x: 60, z: 60, w: 25, h: 75, d: 25 },
  ]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const render = () => {
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2 + 50;
      const focalLength = 320;
      const cosA = Math.cos(angleRef.current);
      const sinA = Math.sin(angleRef.current);

      // Rotate camera pitch (look slightly down)
      const cosP = Math.cos(0.45);
      const sinP = Math.sin(0.45);

      // Draw baseline terrain grids
      ctx.strokeStyle = 'rgba(6,182,212,0.1)';
      ctx.lineWidth = 0.5;
      const gridSize = 180;
      const gridSteps = 12;

      // Draw water plane if flood risk is elevated
      if (flood > 15) {
        ctx.fillStyle = `rgba(249,115,22, ${Math.min(0.2, (flood / 100) * 0.25)})`;
        ctx.strokeStyle = `rgba(249,115,22, ${Math.min(0.3, (flood / 100) * 0.4)})`;
        
        // Draw horizontal plane representing water levels
        const waterY = - (flood * 0.35); // Water height rises
        const corners = [
          { x: -150, y: waterY, z: -150 },
          { x: 150, y: waterY, z: -150 },
          { x: 150, y: waterY, z: 150 },
          { x: -150, y: waterY, z: 150 },
        ];

        const projectedCorners = corners.map(pt => {
          // Rotate Y (yaw)
          const rx1 = pt.x * cosA - pt.z * sinA;
          const rz1 = pt.x * sinA + pt.z * cosA;
          // Rotate X (pitch)
          const ry2 = pt.y * cosP - rz1 * sinP;
          const rz2 = pt.y * sinP + rz1 * cosP;
          
          const scale = focalLength / (rz2 + 250);
          return {
            x: cx + rx1 * scale,
            y: cy + ry2 * scale
          };
        });

        ctx.beginPath();
        ctx.moveTo(projectedCorners[0].x, projectedCorners[0].y);
        for (let i = 1; i < 4; i++) {
          ctx.lineTo(projectedCorners[i].x, projectedCorners[i].y);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      // Draw grid lines
      for (let i = -gridSteps; i <= gridSteps; i++) {
        const offset = (i / gridSteps) * gridSize;
        // Lines parallel to X
        const ptsX1 = { x: -gridSize, y: 0, z: offset };
        const ptsX2 = { x: gridSize, y: 0, z: offset };
        // Lines parallel to Z
        const ptsZ1 = { x: offset, y: 0, z: -gridSize };
        const ptsZ2 = { x: offset, y: 0, z: gridSize };

        const projectLine = (p1: typeof ptsX1, p2: typeof ptsX1) => {
          // Rotate P1
          const rx1 = p1.x * cosA - p1.z * sinA;
          const rz1 = p1.x * sinA + p1.z * cosA;
          const ry1_p = p1.y * cosP - rz1 * sinP;
          const rz1_p = p1.y * sinP + rz1 * cosP;
          
          // Rotate P2
          const rx2 = p2.x * cosA - p2.z * sinA;
          const rz2 = p2.x * sinA + p2.z * cosA;
          const ry2_p = p2.y * cosP - rz2 * sinP;
          const rz2_p = p2.y * sinP + rz2 * cosP;

          const s1 = focalLength / (rz1_p + 250);
          const s2 = focalLength / (rz2_p + 250);

          ctx.beginPath();
          ctx.moveTo(cx + rx1 * s1, cy + ry1_p * s1);
          ctx.lineTo(cx + rx2 * s2, cy + ry2_p * s2);
          ctx.stroke();
        };

        projectLine(ptsX1, ptsX2);
        projectLine(ptsZ1, ptsZ2);
      }

      // Sort buildings back-to-front before drawing to ensure proper overlap (Z-sorting)
      const sortedBuildings = [...buildings.current].map(b => {
        // Rotated Z position for sorting
        const rotZ = b.x * sinA + b.z * cosA;
        return { ...b, rotZ };
      }).sort((a, b) => b.rotZ - a.rotZ);

      // Draw Buildings
      sortedBuildings.forEach((b) => {
        // Draw 3D Box Wireframe
        const h = b.h;
        // Adjust color based on simulation values (e.g. higher traffic/heat shifts color to purple/red)
        let strokeColor = 'rgba(6,182,212,0.45)'; // default cyan
        let glowColor = 'rgba(6,182,212,0.2)';
        
        if (weather > 75) {
          strokeColor = 'rgba(236,72,153,0.55)'; // Pink/Magenta heat
          glowColor = 'rgba(236,72,153,0.2)';
        } else if (traffic > 70) {
          strokeColor = 'rgba(168,85,247,0.5)'; // Purple traffic load
          glowColor = 'rgba(168,85,247,0.2)';
        }

        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 1;

        // Coordinates of 8 vertices
        const w2 = b.w / 2;
        const d2 = b.d / 2;
        const vertices = [
          { x: b.x - w2, y: 0, z: b.z - d2 }, // bottom 4
          { x: b.x + w2, y: 0, z: b.z - d2 },
          { x: b.x + w2, y: 0, z: b.z + d2 },
          { x: b.x - w2, y: 0, z: b.z + d2 },
          { x: b.x - w2, y: -h, z: b.z - d2 }, // top 4
          { x: b.x + w2, y: -h, z: b.z - d2 },
          { x: b.x + w2, y: -h, z: b.z + d2 },
          { x: b.x - w2, y: -h, z: b.z + d2 },
        ];

        const projected = vertices.map(v => {
          // Rotate Yaw (Y)
          const rx = v.x * cosA - v.z * sinA;
          const rz = v.x * sinA + v.z * cosA;
          // Rotate Pitch (X)
          const ry2 = v.y * cosP - rz * sinP;
          const rz2 = v.y * sinP + rz * cosP;

          const scale = focalLength / (rz2 + 250);
          return {
            x: cx + rx * scale,
            y: cy + ry2 * scale
          };
        });

        // Drawing paths
        // Bottom loop
        ctx.beginPath();
        ctx.moveTo(projected[0].x, projected[0].y);
        for (let i = 1; i < 4; i++) ctx.lineTo(projected[i].x, projected[i].y);
        ctx.closePath();
        ctx.stroke();

        // Top loop
        ctx.beginPath();
        ctx.moveTo(projected[4].x, projected[4].y);
        for (let i = 5; i < 8; i++) ctx.lineTo(projected[i].x, projected[i].y);
        ctx.closePath();
        ctx.fillStyle = glowColor;
        ctx.fill();
        ctx.stroke();

        // Pillars linking top and bottom
        for (let i = 0; i < 4; i++) {
          ctx.beginPath();
          ctx.moveTo(projected[i].x, projected[i].y);
          ctx.lineTo(projected[i + 4].x, projected[i + 4].y);
          ctx.stroke();
        }
      });

      // Draw simulated traffic lines (floating dots moving down lanes)
      const dotCount = Math.floor(traffic / 4);
      ctx.fillStyle = '#3b82f6';
      for (let i = 0; i < dotCount; i++) {
        // Calculate dynamic dot positions along road coordinates
        const progress = ((Date.now() / 4000) + (i / dotCount)) % 1;
        const roadX = -120 + progress * 240;
        const roadZ = -20; // tech park expressway road

        const rx = roadX * cosA - roadZ * sinA;
        const rz = roadX * sinA + roadZ * cosA;
        const ry2 = (-2) * cosP - rz * sinP; // just off the ground
        const rz2 = (-2) * sinP + rz * cosP;

        const scale = focalLength / (rz2 + 250);
        ctx.beginPath();
        ctx.arc(cx + rx * scale, cy + ry2 * scale, 2, 0, Math.PI * 2);
        ctx.shadowBlur = 4;
        ctx.shadowColor = '#3b82f6';
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      // Adjust rotation speed based on status
      if (isPlaying) {
        angleRef.current += 0.005;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isPlaying, traffic, flood, garbage, weather, population]);

  // Recalculating predicted impacts dynamically
  const gridlockIndex = Math.round(traffic * 1.15 + population * 0.1);
  const subwayRisk = flood > 60 ? 'Critical' : flood > 35 ? 'Moderate' : 'Nominal';
  const sanitationStrain = Math.min(100, Math.round(garbage * 1.3 + population * 0.15));
  const healthScore = Math.max(0, 100 - Math.round((traffic + flood + garbage + (weather > 80 ? 30 : 5)) / 4));

  return (
    <div className="glass-card p-6 rounded-2xl border border-white/5 bg-slate-900/10 flex flex-col xl:flex-row gap-6 select-none min-h-[550px]">
      
      {/* Simulation Controls Panel (Left) */}
      <div className="w-full xl:w-80 flex flex-col justify-between border-r border-white/5 pr-0 xl:pr-6">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <Box className="w-5 h-5 text-neon-cyan animate-pulse" />
            <h3 className="text-sm font-semibold tracking-tight text-white uppercase font-mono text-gray-400">Simulation parameters</h3>
          </div>

          <p className="text-xs text-gray-500 leading-relaxed font-light">
            Adjust variables to simulate stress tests in real-time. The 3D model and predictive impact diagnostics will react immediately.
          </p>

          {/* Sliders */}
          <div className="space-y-4 font-mono text-xs text-gray-400">
            {/* Traffic */}
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <span>Traffic Density</span>
                <span className="text-white font-bold">{traffic}%</span>
              </div>
              <input
                type="range" min="10" max="100" value={traffic}
                onChange={(e) => setTraffic(Number(e.target.value))}
                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-neon-cyan"
              />
            </div>

            {/* Flood Risk */}
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <span>Hydraulic Load / Flood</span>
                <span className="text-white font-bold">{flood}%</span>
              </div>
              <input
                type="range" min="0" max="100" value={flood}
                onChange={(e) => setFlood(Number(e.target.value))}
                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-neon-cyan"
              />
            </div>

            {/* Solid Waste */}
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <span>Waste Accumulation</span>
                <span className="text-white font-bold">{garbage}%</span>
              </div>
              <input
                type="range" min="5" max="100" value={garbage}
                onChange={(e) => setGarbage(Number(e.target.value))}
                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-neon-cyan"
              />
            </div>

            {/* Heat weather */}
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <span>Ambient Grid Heat</span>
                <span className="text-white font-bold">{weather}°C</span>
              </div>
              <input
                type="range" min="15" max="90" value={weather}
                onChange={(e) => setWeather(Number(e.target.value))}
                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-neon-cyan"
              />
            </div>

            {/* Population */}
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <span>Active Egress Flow</span>
                <span className="text-white font-bold">{population}%</span>
              </div>
              <input
                type="range" min="20" max="100" value={population}
                onChange={(e) => setPopulation(Number(e.target.value))}
                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-neon-cyan"
              />
            </div>
          </div>
        </div>

        {/* Rotation Controls */}
        <div className="flex items-center gap-2 pt-6 xl:pt-0 border-t border-white/5 mt-6 xl:mt-0">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex-1 py-2 rounded-lg border border-white/5 bg-white/5 hover:bg-white/10 text-xs font-mono font-medium flex items-center justify-center gap-1.5 cursor-pointer text-gray-300 hover:text-white transition-all"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" /> Pause Rotation
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" /> Resume Rotation
              </>
            )}
          </button>
        </div>
      </div>

      {/* Center Area: 3D City Wireframe Render */}
      <div className="flex-1 bg-slate-950/80 rounded-xl border border-white/5 relative min-h-[350px] flex items-center justify-center overflow-hidden">
        <canvas
          ref={canvasRef}
          width={450}
          height={350}
          className="w-full max-w-[480px] aspect-[4/3] bg-transparent"
        />
        {/* Hologram Overlay Indicators */}
        <div className="absolute top-4 left-4 font-mono text-[9px] text-gray-600 pointer-events-none">
          TWIN STATE: HOLOGRAPHIC_SIMULATOR // ONLINE
        </div>
      </div>

      {/* Right Area: Predicted Impacts Panel */}
      <div className="w-full xl:w-80 flex flex-col justify-between bg-slate-950/40 p-5 rounded-xl border border-white/5">
        <div className="space-y-6">
          <div className="pb-3 border-b border-white/5">
            <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block mb-0.5">
              Simulated Result
            </span>
            <h4 className="text-sm font-bold text-white uppercase font-mono">Impact Analysis</h4>
          </div>

          {/* Simulated variables stats */}
          <div className="space-y-4 font-mono text-xs">
            {/* Health Score */}
            <div className="bg-white/5 p-3 rounded-lg flex items-center justify-between border border-white/5">
              <span className="text-gray-500">Global Score</span>
              <span className={`text-base font-extrabold ${
                healthScore > 75 ? 'text-neon-cyan' : healthScore > 50 ? 'text-neon-orange' : 'text-red-400'
              }`}>{healthScore}/100</span>
            </div>

            {/* Gridlock */}
            <div>
              <span className="text-[9px] text-gray-500 block mb-0.5">GRIDLOCK INDEX</span>
              <div className="flex justify-between items-baseline mb-1">
                <span className="text-sm font-extrabold text-white">{gridlockIndex}% Risk</span>
                <span className="text-[9px] text-gray-500">{gridlockIndex > 70 ? 'Congested' : 'Nominal'}</span>
              </div>
              <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all ${
                    gridlockIndex > 70 ? 'bg-neon-purple' : 'bg-neon-blue'
                  }`} 
                  style={{ width: `${gridlockIndex}%` }} 
                />
              </div>
            </div>

            {/* Ingress Risk */}
            <div>
              <span className="text-[9px] text-gray-500 block mb-1">SUBWAY INGRESS RISK</span>
              <span className={`text-xs font-bold border rounded px-2.5 py-1 inline-block ${
                subwayRisk === 'Critical' 
                  ? 'border-red-500/25 bg-red-500/5 text-red-400' 
                  : subwayRisk === 'Moderate'
                  ? 'border-orange-500/25 bg-orange-500/5 text-orange-400'
                  : 'border-neon-cyan/25 bg-neon-cyan/5 text-neon-cyan'
              }`}>
                {subwayRisk} Threshold
              </span>
            </div>

            {/* Waste Strain */}
            <div>
              <span className="text-[9px] text-gray-500 block mb-0.5">DEPOT WORKLOAD STRAIN</span>
              <div className="flex justify-between items-baseline mb-1">
                <span className="text-sm font-extrabold text-white">{sanitationStrain}%</span>
                <span className="text-[9px] text-gray-500">{sanitationStrain > 75 ? 'Heavy Load' : 'Stable'}</span>
              </div>
              <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all ${
                    sanitationStrain > 75 ? 'bg-red-500' : 'bg-neon-green'
                  }`} 
                  style={{ width: `${sanitationStrain}%` }} 
                />
              </div>
            </div>
          </div>
        </div>

        {/* AI Action direct feedback based on sliders */}
        <div className="border-t border-white/5 pt-4 mt-6">
          <div className="flex gap-2 items-start text-xs font-sans text-gray-400">
            <AlertTriangle className="w-4 h-4 text-neon-cyan shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              {healthScore < 70 
                ? 'AI recommendation: Dispatch structural pavement and sanitation support immediately to balance grid stress.'
                : 'System parameters remain within stable thresholds. AI monitoring active.'}
            </p>
          </div>
        </div>

      </div>

    </div>
  );
};
