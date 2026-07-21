const TYPE_THEMES = {
  'Galaxy':             { bg: 'from-indigo-900 via-purple-900 to-slate-900', accent: '#818cf8', shape: 'spiral' },
  'Globular Cluster':   { bg: 'from-amber-900 via-yellow-900 to-slate-900',  accent: '#fbbf24', shape: 'globe' },
  'Open Cluster':       { bg: 'from-sky-900 via-blue-900 to-slate-900',      accent: '#38bdf8', shape: 'scatter' },
  'Nebula':             { bg: 'from-pink-900 via-rose-900 to-slate-900',      accent: '#f472b6', shape: 'cloud' },
  'Planetary Nebula':   { bg: 'from-teal-900 via-cyan-900 to-slate-900',     accent: '#2dd4bf', shape: 'ring' },
  'Supernova Remnant':  { bg: 'from-red-900 via-orange-900 to-slate-900',    accent: '#f87171', shape: 'burst' },
  'Star Cloud':         { bg: 'from-violet-900 via-purple-900 to-slate-900', accent: '#c084fc', shape: 'cloud' },
  'Double Star':        { bg: 'from-slate-800 via-slate-900 to-slate-950',   accent: '#e2e8f0', shape: 'double' },
  'Asterism':           { bg: 'from-slate-800 via-blue-900 to-slate-900',    accent: '#93c5fd', shape: 'scatter' },
};

const DEFAULT_THEME = { bg: 'from-slate-800 to-slate-900', accent: '#94a3b8', shape: 'scatter' };

function StarField({ count = 20, seed = 0 }) {
  const stars = Array.from({ length: count }, (_, i) => {
    const s = (seed * 37 + i * 73) % 100;
    const x = ((s * 17 + i * 31) % 100);
    const y = ((s * 23 + i * 41) % 100);
    const size = ((s + i) % 3) + 1;
    const opacity = (((s * 13) % 60) + 30) / 100;
    return { x, y, size, opacity };
  });
  return stars.map((star, i) => (
    <circle key={i} cx={`${star.x}%`} cy={`${star.y}%`} r={star.size / 2} fill="white" fillOpacity={star.opacity} />
  ));
}

function SpiralGalaxy({ accent }) {
  return (
    <g transform="translate(50,50)">
      <ellipse rx="28" ry="8" fill={accent} fillOpacity="0.15" />
      <ellipse rx="20" ry="6" fill={accent} fillOpacity="0.25" />
      <ellipse rx="10" ry="4" fill={accent} fillOpacity="0.5" />
      <circle r="4" fill={accent} fillOpacity="0.9" />
      <path d="M 0,0 Q 15,-10 28,-5 Q 35,0 20,8 Q 5,14 -10,8 Q -20,0 0,0" fill={accent} fillOpacity="0.12" />
      <path d="M 0,0 Q -15,10 -28,5 Q -35,0 -20,-8 Q -5,-14 10,-8 Q 20,0 0,0" fill={accent} fillOpacity="0.12" />
    </g>
  );
}

function GlobularCluster({ accent }) {
  const dots = [];
  for (let i = 0; i < 40; i++) {
    const angle = (i / 40) * Math.PI * 2;
    const r = ((i * 7) % 25) + 5;
    const x = 50 + r * Math.cos(angle) + ((i * 3) % 5) - 2;
    const y = 50 + r * Math.sin(angle) * 0.7 + ((i * 5) % 5) - 2;
    const size = (i % 3) + 1;
    dots.push(<circle key={i} cx={x} cy={y} r={size * 0.4} fill={accent} fillOpacity={0.6 - r / 60} />);
  }
  return (
    <g>
      <circle cx="50" cy="50" r="20" fill={accent} fillOpacity="0.08" />
      <circle cx="50" cy="50" r="12" fill={accent} fillOpacity="0.15" />
      <circle cx="50" cy="50" r="6"  fill={accent} fillOpacity="0.4" />
      <circle cx="50" cy="50" r="2"  fill={accent} fillOpacity="0.9" />
      {dots}
    </g>
  );
}

function OpenCluster({ accent }) {
  const stars = [];
  for (let i = 0; i < 18; i++) {
    const angle = (i / 18) * Math.PI * 2 + (i % 3) * 0.3;
    const r = 10 + (i % 4) * 8;
    const x = 50 + r * Math.cos(angle);
    const y = 50 + r * Math.sin(angle);
    const size = (i % 3) + 1;
    stars.push(<circle key={i} cx={x} cy={y} r={size * 0.7} fill={accent} fillOpacity={0.5 + (i % 3) * 0.2} />);
  }
  return <g>{stars}</g>;
}

function Nebula({ accent }) {
  return (
    <g>
      <ellipse cx="50" cy="50" rx="35" ry="25" fill={accent} fillOpacity="0.08" />
      <ellipse cx="42" cy="45" rx="20" ry="15" fill={accent} fillOpacity="0.12" />
      <ellipse cx="58" cy="55" rx="18" ry="12" fill={accent} fillOpacity="0.12" />
      <ellipse cx="50" cy="50" rx="10" ry="7"  fill={accent} fillOpacity="0.25" />
      <ellipse cx="50" cy="50" rx="4"  ry="3"  fill={accent} fillOpacity="0.6" />
    </g>
  );
}

function RingNebula({ accent }) {
  return (
    <g>
      <circle cx="50" cy="50" r="28" fill="none" stroke={accent} strokeWidth="8" strokeOpacity="0.15" />
      <circle cx="50" cy="50" r="22" fill="none" stroke={accent} strokeWidth="4" strokeOpacity="0.3" />
      <circle cx="50" cy="50" r="16" fill={accent} fillOpacity="0.08" />
      <circle cx="50" cy="50" r="10" fill={accent} fillOpacity="0.15" />
      <circle cx="50" cy="50" r="2"  fill={accent} fillOpacity="0.7" />
    </g>
  );
}

function Burst({ accent }) {
  const rays = Array.from({ length: 12 }, (_, i) => {
    const angle = (i / 12) * Math.PI * 2;
    const r1 = 8, r2 = 30 + (i % 3) * 8;
    return (
      <line key={i} x1={50 + r1 * Math.cos(angle)} y1={50 + r1 * Math.sin(angle)}
        x2={50 + r2 * Math.cos(angle)} y2={50 + r2 * Math.sin(angle)}
        stroke={accent} strokeWidth="1.5" strokeOpacity={0.2 + (i % 3) * 0.1} />
    );
  });
  return (
    <g>
      {rays}
      <circle cx="50" cy="50" r="18" fill={accent} fillOpacity="0.1" />
      <circle cx="50" cy="50" r="10" fill={accent} fillOpacity="0.2" />
      <circle cx="50" cy="50" r="5"  fill={accent} fillOpacity="0.6" />
      <circle cx="50" cy="50" r="2"  fill={accent} fillOpacity="1" />
    </g>
  );
}

function DoubleStarShape({ accent }) {
  return (
    <g>
      <circle cx="38" cy="50" r="6" fill={accent} fillOpacity="0.9" />
      <circle cx="38" cy="50" r="12" fill={accent} fillOpacity="0.15" />
      <circle cx="62" cy="50" r="4" fill={accent} fillOpacity="0.7" />
      <circle cx="62" cy="50" r="8" fill={accent} fillOpacity="0.1" />
    </g>
  );
}

function ObjectShape({ shape, accent }) {
  switch (shape) {
    case 'spiral': return <SpiralGalaxy accent={accent} />;
    case 'globe':  return <GlobularCluster accent={accent} />;
    case 'scatter': return <OpenCluster accent={accent} />;
    case 'cloud':  return <Nebula accent={accent} />;
    case 'ring':   return <RingNebula accent={accent} />;
    case 'burst':  return <Burst accent={accent} />;
    case 'double': return <DoubleStarShape accent={accent} />;
    default:       return <OpenCluster accent={accent} />;
  }
}

export default function ObjectImage({ objectType, messierId, size = 'card' }) {
  const theme = TYPE_THEMES[objectType] || DEFAULT_THEME;
  const seedNum = messierId ? parseInt(messierId.replace('M', ''), 10) : 0;
  const isSmall = size === 'card';

  return (
    <div className={`w-full h-full bg-gradient-to-br ${theme.bg} flex items-center justify-center overflow-hidden`}>
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <StarField count={isSmall ? 20 : 50} seed={seedNum} />
        <ObjectShape shape={theme.shape} accent={theme.accent} />
        {messierId && (
          <text
            x="50" y="95"
            textAnchor="middle"
            fontSize={isSmall ? 6 : 4}
            fill="white"
            fillOpacity="0.4"
            fontFamily="monospace"
            fontWeight="bold"
          >
            {messierId}
          </text>
        )}
      </svg>
    </div>
  );
}
