const structures = {
  home: {
    links: [],
    nodes: [],
    name: true,
  },
  work: {
    nodes: [[40, 42], [86, 28], [86, 56], [132, 28], [132, 56], [178, 42]],
    links: [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5]],
  },
  teaching: {
    nodes: [[120, 26], [120, 67], [80, 104], [160, 104], [48, 147], [90, 147], [150, 147], [192, 147]],
    links: [[0, 1], [1, 2], [1, 3], [2, 4], [2, 5], [3, 6], [3, 7]],
  },
  experience: {
    nodes: [[32, 132], [68, 51], [104, 120], [146, 43], [207, 100]],
    links: [[0, 1], [1, 2], [2, 3], [3, 4]],
  },
  capabilities: {
    nodes: [[54, 53], [120, 34], [186, 53], [74, 128], [166, 128]],
    links: [[0, 1], [1, 2], [2, 4], [4, 3], [3, 0]],
  },
  dsa: {
    nodes: [[120, 23], [69, 65], [171, 65], [42, 116], [94, 116], [146, 116], [198, 116], [69, 157], [171, 157]],
    links: [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [3, 7], [6, 8]],
  },
  professionalengagements: {
    nodes: [[38, 42], [38, 90], [38, 138], [120, 32], [120, 70], [120, 110], [120, 148], [202, 58], [202, 122]],
    links: [[0, 3], [0, 4], [1, 4], [1, 5], [2, 5], [2, 6], [3, 7], [4, 7], [4, 8], [5, 8], [6, 8]],
  },
  contact: {
    nodes: [[120, 88]],
    links: [],
  },
  notFound: {
    nodes: [[32, 32], [80, 55], [178, 36], [133, 95], [42, 145], [199, 150], [107, 156]],
    links: [[0, 1], [2, 3], [4, 6]],
  },
};

function getStructure(pathname) {
  const path = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (path === '/') return structures.home;
  const key = path.slice(1);
  return structures[key] ?? structures.notFound;
}

export default function StaticStructure({ pathname = '/' }) {
  const structure = getStructure(pathname);

  return (
    <div className="journey-scene journey-scene--static" aria-hidden="true">
      <svg viewBox="0 0 240 180" role="presentation">
        {structure.name ? (
          <text x="120" y="85" textAnchor="middle">
            <tspan x="120">KAUSTUBH</tspan>
            <tspan x="120" dy="30">DESHMUKH</tspan>
          </text>
        ) : (
          <>
            {structure.links.map(([from, to]) => (
              <line
                key={`${from}-${to}`}
                x1={structure.nodes[from][0]}
                y1={structure.nodes[from][1]}
                x2={structure.nodes[to][0]}
                y2={structure.nodes[to][1]}
              />
            ))}
            {structure.nodes.map(([x, y], index) => (
              <circle key={`${x}-${y}-${index}`} cx={x} cy={y} r={index % 3 === 0 ? 2.2 : 1.5} />
            ))}
          </>
        )}
      </svg>
    </div>
  );
}
