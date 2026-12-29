export const HERO_MODES = {
  engineer: {
    label: 'Engineer',
    role: 'Full-Stack React Engineer',
    summary: 'I build thoughtful web software and explore practical applications of AI and machine learning.',
    focus: ['React', 'Software architecture', 'AI / ML'],
    action: { label: 'Explore selected work', href: '/work' },
    output: 'Engineering perspective ready.',
  },
  teacher: {
    label: 'Teacher',
    role: 'Assistant Professor · Engineering Educator',
    summary: 'I teach programming and guide engineering students through problem-solving and project work.',
    focus: ['C++ · OOP · OOPL', 'Python · PPS', 'Student mentoring'],
    action: { label: 'Explore teaching', href: '/teaching' },
    output: 'Teaching perspective ready.',
  },
};

export const PROFILE_CODE = [
  { text: 'const profile = {', type: 'keyword' },
  { text: '  name: "Kaustubh Deshmukh",', type: 'property' },
  { text: '  focus: ["React", "AI/ML", "Education"],', type: 'property' },
  { text: '};', type: 'plain' },
  { text: 'runPortfolio();', type: 'call' },
];
