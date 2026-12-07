/**
 * Lightweight SVG fallback for devices without WebGL support or when
 * `prefers-reduced-motion: reduce` is active.
 * Mirrors the Hybrid Cloud (Public Cloud <-> VPN / Direct Connect <-> On-Prem) architecture.
 */
export default function CloudInfraFallback() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#020612]"
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,240,255,0.12),rgba(29,78,216,0.08)_48%,transparent_75%)]" />

      <svg
        viewBox="0 0 440 360"
        className="h-[90%] w-[90%] select-none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="tunnelGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        {/* Left Isometric Platform: Public Cloud */}
        <polygon
          points="30,205 125,150 205,196 110,252"
          fill="#06122b"
          fillOpacity="0.7"
          stroke="#00f0ff"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />

        {/* Cloud Silhouette */}
        <path
          d="M68 128 C55 128 46 118 46 106 C46 95 54 86 65 85 C70 70 85 62 100 66 C110 56 128 58 136 70 C148 71 157 81 157 94 C157 107 147 118 134 118 L68 128 Z"
          fill="#00f0ff"
          fillOpacity="0.14"
          stroke="#00f0ff"
          strokeWidth="1.5"
        />

        {/* Cloud Compute Cubes */}
        {[
          { x: 96, y: 175 },
          { x: 132, y: 194 },
          { x: 112, y: 214 },
        ].map((c, i) => (
          <g key={i} transform={`translate(${c.x}, ${c.y})`}>
            <polygon
              points="0,-10 12,-3 12,10 0,17 -12,10 -12,-3"
              fill="#0a1f44"
              stroke="#00f0ff"
              strokeWidth="1.2"
            />
          </g>
        ))}

        {/* Right Isometric Platform: On-Prem Data Center */}
        <polygon
          points="235,196 320,146 410,198 325,248"
          fill="#06122b"
          fillOpacity="0.7"
          stroke="#3b82f6"
          strokeOpacity="0.6"
          strokeWidth="1.5"
        />

        {/* On-Prem Server Towers */}
        {[
          { x: 292, y: 148, h: 42 },
          { x: 324, y: 134, h: 48 },
          { x: 356, y: 156, h: 40 },
        ].map((t, i) => (
          <rect
            key={i}
            x={t.x}
            y={t.y}
            width="20"
            height={t.h}
            rx="2"
            fill="#071430"
            stroke="#00f0ff"
            strokeWidth="1.3"
          />
        ))}

        {/* Center VPN Tunnel */}
        <line
          x1="175"
          y1="178"
          x2="275"
          y2="178"
          stroke="url(#tunnelGrad)"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <rect
          x="196"
          y="164"
          width="16"
          height="26"
          rx="2"
          fill="#06122b"
          stroke="#00f0ff"
          strokeWidth="1.4"
        />

        {/* Direct Connect Line */}
        <path
          d="M120 250 L185 288 L265 288 L325 248"
          stroke="#00f0ff"
          strokeOpacity="0.7"
          strokeWidth="1.6"
          strokeDasharray="5 4"
        />
      </svg>
    </div>
  );
}
