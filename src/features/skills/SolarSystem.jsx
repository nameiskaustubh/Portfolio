import { useState } from 'react';
import './solar-system.css';

const technologies = [
  { name: 'JavaScript', color: '#f3c94e', note: 'Programming language' },
  { name: 'Python', color: '#5c9de8', note: 'Programming language' },
  { name: 'C++', color: '#9aa9d0', note: 'Programming language' },
  { name: 'Java', color: '#ed8152', note: 'Programming language' },
  { name: 'React', color: '#61dafb', note: 'Frontend development' },
  { name: 'Node.js', color: '#83c77b', note: 'Backend development' },
  { name: 'Flutter', color: '#60c6f2', note: 'Mobile application development' },
  { name: 'Firebase', color: '#f6a942', note: 'Backend platform' },
  { name: 'MongoDB', color: '#75c885', note: 'Database' },
  { name: 'MySQL', color: '#69b8da', note: 'Database' },
  { name: 'Git', color: '#f07657', note: 'Version control' },
  { name: 'Tailwind CSS', color: '#58cbe0', note: 'Styling' },
  { name: 'GSAP', color: '#8ccf55', note: 'Animation' },
  { name: 'Vite', color: '#b88df1', note: 'Build tooling' },
  { name: 'TypeScript', color: '#5592d5', note: 'Programming language' },
  { name: 'Express', color: '#b5b0c3', note: 'Backend development' },
];

export default function SolarSystem() {
  const [selected, setSelected] = useState(null);
  const selectTechnology = (technology) => {
    setSelected((current) => current?.name === technology.name ? null : technology);
  };

  return (
    <div className="solar-layout">
      <div className="solar-system" role="group" aria-label="Technology list. Select a technology to see its category.">
        {technologies.map((technology) => (
          <button
            key={technology.name}
            type="button"
            className="solar-planet"
            style={{ '--planet-color': technology.color }}
            onClick={() => selectTechnology(technology)}
            aria-pressed={selected?.name === technology.name}
          >
            <strong>{technology.name}</strong>
            <span>{technology.note}</span>
          </button>
        ))}
      </div>
      <div className="solar-caption" aria-live="polite">
        {selected ? <><strong style={{ color: selected.color }}>{selected.name}</strong><span>{selected.note}</span></> : <><strong>Software Engineering</strong><span>Select a technology to explore its category</span></>}
      </div>
    </div>
  );
}
